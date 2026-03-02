export const ROLES = {
  USER: 'USER',
  ADMIN: 'ADMIN',
} as const;

export const PLANS = {
  FREE: 'FREE',
  PRO: 'PRO',
} as const;

export const AI_MODELS = {
  BASIC: 'gpt-3.5-turbo',
  PREMIUM: 'gpt-4.1',
  ALT_PREMIUM: 'claude-3.5-sonnet',
} as const;

export const LOGIN_RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
export const LOGIN_RATE_LIMIT_MAX = 20;

