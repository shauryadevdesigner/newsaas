import { AiStatus, Plan } from '@prisma/client';
import { prisma } from '../config/prisma';
import { env } from '../config/env';
import { createChatCompletion, OpenRouterChatCompletionParams } from '../config/openrouter';
import { AI_MODELS } from '../utils/constants';
import { AppError } from '../utils/errors';
import { recordUsageAnalytics } from './analyticsService';
import { broadcastToUser } from '../realtime/ws';
import { redisClient } from '../config/redis';
import { createHash } from 'crypto';

export type AiRequestParams = {
  userId: string;
  prompt: string;
  model?: string;
  maxTokens?: number;
  temperature?: number;
};

export type AiResponse = {
  modelUsed: string;
  prompt: string;
  response: string;
  tokensUsed: number;
  cost: number;
};

function selectModel(plan: Plan, requestedModel?: string): string {
  if (requestedModel) return requestedModel;
  if (plan === Plan.PRO) return AI_MODELS.PREMIUM;
  return AI_MODELS.BASIC;
}

function estimateCost(tokens: number, model: string): number {
  // Very simple flat pricing model; in real life use provider prices.
  const per1k =
    model === AI_MODELS.BASIC ? 0.002 :
    model === AI_MODELS.PREMIUM ? 0.01 :
    0.008;
  return (tokens / 1000) * per1k;
}

export async function runAiRequest(params: AiRequestParams): Promise<AiResponse> {
  const { userId, prompt, model, maxTokens = 512, temperature = 0.7 } = params;
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw new AppError('User not found', 404);
  }
  if (user.isBanned) {
    throw new AppError('User is banned', 403);
  }

  const primaryModel = selectModel(user.plan, model);
  const fallbackModel = user.plan === Plan.PRO ? AI_MODELS.ALT_PREMIUM : AI_MODELS.BASIC;

  // Redis caching for frequent prompts (by model + prompt hash)
  let cacheKey: string | null = null;
  try {
    if (!redisClient.isOpen) {
      await redisClient.connect();
    }
    const hash = createHash('sha256').update(primaryModel + '|' + prompt).digest('hex');
    cacheKey = `ai-cache:${primaryModel}:${hash}`;
    const cached = await redisClient.get(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached) as AiResponse;
      return parsed;
    }
  } catch {
    // cache failures are non-fatal
  }

  const baseParams: OpenRouterChatCompletionParams = {
    model: primaryModel,
    messages: [{ role: 'user', content: prompt }],
    max_tokens: maxTokens,
    temperature,
  };

  const start = Date.now();

  const execute = async (modelToUse: string): Promise<AiResponse & { status: AiStatus; latencyMs: number }> => {
    const completion = await createChatCompletion({
      ...baseParams,
      model: modelToUse,
    });

    const message = completion.choices[0]?.message?.content ?? '';
    const tokensUsed = completion.usage?.total_tokens ?? 0;
    const cost = estimateCost(tokensUsed, modelToUse);
    const latencyMs = Date.now() - start;

    return {
      modelUsed: modelToUse,
      prompt,
      response: message,
      tokensUsed,
      cost,
      status: AiStatus.SUCCESS,
      latencyMs,
    };
  };

  let result: Awaited<ReturnType<typeof execute>>;
  try {
    result = await execute(primaryModel);
  } catch (err) {
    // retry with fallback
    try {
      result = await execute(fallbackModel);
    } catch {
      const latencyMs = Date.now() - start;
      await prisma.aiLog.create({
        data: {
          userId,
          modelUsed: primaryModel,
          prompt,
          response: '',
          tokensUsed: 0,
          cost: 0,
          status: AiStatus.FAILED,
          latencyMs,
        },
      });
      await recordUsageAnalytics({
        userId,
        model: primaryModel,
        tokensUsed: 0,
        success: false,
      });
      throw new AppError('AI provider error', 502);
    }
  }

  // enforce credits (simple: 1 credit per token)
  if (user.credits < result.tokensUsed) {
    throw new AppError('Insufficient credits', 402);
  }

  const updatedUser = await prisma.$transaction(async (tx) => {
    const newUser = await tx.user.update({
      where: { id: userId },
      data: { credits: { decrement: result.tokensUsed } },
      select: { id: true, credits: true, plan: true },
    });

    await tx.aiLog.create({
      data: {
        userId,
        modelUsed: result.modelUsed,
        prompt: result.prompt,
        response: result.response,
        tokensUsed: result.tokensUsed,
        cost: result.cost,
        status: result.status,
        latencyMs: result.latencyMs,
      },
    });

    return newUser;
  });

  await recordUsageAnalytics({
    userId,
    model: result.modelUsed,
    tokensUsed: result.tokensUsed,
    success: true,
  });

  if (updatedUser) {
    broadcastToUser(userId, {
      type: 'usage_update',
      creditsRemaining: updatedUser.credits,
      lastTokensUsed: result.tokensUsed,
      timestamp: new Date().toISOString(),
    });
  }

  // store in cache for future identical prompts
  if (cacheKey) {
    try {
      await redisClient.set(cacheKey, JSON.stringify(result), {
        EX: 60 * 5, // 5 minutes
      });
    } catch {
      // ignore cache errors
    }
  }

  return {
    modelUsed: result.modelUsed,
    prompt: result.prompt,
    response: result.response,
    tokensUsed: result.tokensUsed,
    cost: result.cost,
  };
}

export async function refillCreditsForPlan(userId: string, plan: Plan): Promise<void> {
  const newCredits = plan === Plan.PRO ? env.PRO_DAILY_CREDITS : env.FREE_DAILY_CREDITS;
  await prisma.user.update({
    where: { id: userId },
    data: { credits: newCredits },
  });
}

