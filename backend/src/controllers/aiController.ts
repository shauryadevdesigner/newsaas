import type { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { runAiRequest } from '../services/aiService';
import { sendSuccess } from '../utils/response';
import { env } from '../config/env';
import fetch from 'node-fetch';
import { logger } from '../config/logger';
import { AiStatus } from '@prisma/client';
import { prisma } from '../config/prisma';
import { recordUsageAnalytics } from '../services/analyticsService';
import { AI_MODELS } from '../utils/constants';
import { broadcastToUser } from '../realtime/ws';

const aiRequestSchema = z.object({
  prompt: z.string().min(1),
  model: z.string().optional(),
  maxTokens: z.number().int().positive().max(4096).optional(),
  temperature: z.number().min(0).max(2).optional(),
});

export async function aiChatHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, error: { message: 'Unauthorized' } });
      return;
    }
    const body = aiRequestSchema.parse(req.body);
    const result = await runAiRequest({
      userId: req.user.id,
      prompt: body.prompt,
      model: body.model,
      maxTokens: body.maxTokens,
      temperature: body.temperature,
    });
    sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
}

// SSE streaming endpoint using OpenRouter's streaming API
export async function aiChatStreamHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  if (!req.user) {
    res.status(401).json({ success: false, error: { message: 'Unauthorized' } });
    return;
  }

  const parseResult = aiRequestSchema.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ success: false, error: { message: 'Invalid request', details: parseResult.error.issues } });
    return;
  }

  const { prompt, model, maxTokens = 512, temperature = 0.7 } = parseResult.data;
  const user = req.user;

  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
  });

  const controller = new AbortController();
  req.on('close', () => {
    controller.abort();
  });

  const modelToUse = model ?? (user.plan === 'PRO' ? AI_MODELS.PREMIUM : AI_MODELS.BASIC);
  const start = Date.now();
  let fullResponse = '';
  let totalTokens = 0;

  try {
    const orRes = await fetch(`${env.OPENROUTER_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
      },
      body: JSON.stringify({
        model: modelToUse,
        stream: true,
        max_tokens: maxTokens,
        temperature,
        messages: [{ role: 'user', content: prompt }],
      }),
      signal: controller.signal,
    });

    if (!orRes.ok || !orRes.body) {
      const text = await orRes.text().catch(() => '');
      throw new Error(`OpenRouter stream error: ${orRes.status} ${text}`);
    }

    const reader = orRes.body.getReader();

    const encoder = new TextEncoder();
    const decoder = new TextDecoder();

    // Stream chunks to client as SSE
    // We assume OpenRouter returns event-stream style chunks (similar to OpenAI).
    // We simply forward the raw text to the client.
    // Client is responsible for parsing if needed.
    const sendEvent = (data: string) => {
      res.write(`data: ${data}\n\n`);
    };

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunkText = decoder.decode(value);
      fullResponse += chunkText;
      sendEvent(chunkText);
    }

    // SSE end event
    res.write('event: end\n');
    res.write('data: [DONE]\n\n');
    res.end();

    // We don't know exact tokensUsed from stream; estimate by length.
    totalTokens = Math.ceil((prompt.length + fullResponse.length) / 4);
    const cost = (totalTokens / 1000) * 0.01;
    const latencyMs = Date.now() - start;

    const updatedUser = await prisma.$transaction(async (tx) => {
      const dbUser = await tx.user.findUnique({ where: { id: user.id } });
      if (!dbUser) return;
      if (dbUser.credits < totalTokens) {
        return dbUser;
      }

      const newUser = await tx.user.update({
        where: { id: user.id },
        data: { credits: { decrement: totalTokens } },
        select: { id: true, credits: true, plan: true },
      });

      await tx.aiLog.create({
        data: {
          userId: user.id,
          modelUsed: modelToUse,
          prompt,
          response: fullResponse,
          tokensUsed: totalTokens,
          cost,
          status: AiStatus.SUCCESS,
          latencyMs,
        },
      });

      return newUser;
    });

    await recordUsageAnalytics({
      userId: user.id,
      model: modelToUse,
      tokensUsed: totalTokens,
      success: true,
    });

    if (updatedUser) {
      broadcastToUser(user.id, {
        type: 'usage_update',
        creditsRemaining: updatedUser.credits,
        lastTokensUsed: totalTokens,
        timestamp: new Date().toISOString(),
      });
    }
  } catch (err) {
    logger.error({ err }, 'Streaming AI error');
    try {
      res.write('event: error\n');
      res.write(`data: ${JSON.stringify({ message: 'Streaming error' })}\n\n`);
      res.end();
    } catch {
      // ignore
    }
    next(err);
  }
}

const promptImproveSchema = z.object({
  prompt: z.string().min(1),
});

export async function aiPromptImproveHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, error: { message: 'Unauthorized' } });
      return;
    }
    const body = promptImproveSchema.parse(req.body);

    const wrappedPrompt = [
      'You are an expert prompt engineer.',
      'Rewrite the following prompt to be clearer, more specific, and optimized for high-quality AI model responses.',
      'Return ONLY the improved prompt text, without additional commentary.',
      '',
      body.prompt,
    ].join('\n');

    const result = await runAiRequest({
      userId: req.user.id,
      prompt: wrappedPrompt,
      model: undefined,
      maxTokens: 512,
      temperature: 0.4,
    });

    sendSuccess(res, {
      suggestedPrompt: result.response,
      originalPrompt: body.prompt,
    });
  } catch (err) {
    next(err);
  }
}


