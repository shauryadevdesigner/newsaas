import fetch from 'node-fetch';
import { env } from './env';

export interface OpenRouterChatCompletionParams {
  model: string;
  messages: { role: 'system' | 'user' | 'assistant'; content: string }[];
  max_tokens?: number;
  temperature?: number;
}

export interface OpenRouterChoice {
  message: {
    role: string;
    content: string;
  };
}

export interface OpenRouterChatCompletionResponse {
  id: string;
  choices: OpenRouterChoice[];
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export async function createChatCompletion(
  params: OpenRouterChatCompletionParams,
): Promise<OpenRouterChatCompletionResponse> {
  const res = await fetch(`${env.OPENROUTER_BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
    },
    body: JSON.stringify({
      ...params,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`OpenRouter error: ${res.status} ${text}`);
  }

  return (await res.json()) as OpenRouterChatCompletionResponse;
}

