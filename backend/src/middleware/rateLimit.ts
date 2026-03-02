import rateLimit from 'express-rate-limit';
import type { Request } from 'express';
import { LOGIN_RATE_LIMIT_MAX, LOGIN_RATE_LIMIT_WINDOW_MS } from '../utils/constants';

export const loginRateLimiter = rateLimit({
  windowMs: LOGIN_RATE_LIMIT_WINDOW_MS,
  max: LOGIN_RATE_LIMIT_MAX,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => {
    const ip = req.ip || req.headers['x-forwarded-for']?.toString() || 'unknown';
    const email = (req.body?.email as string | undefined) ?? '';
    return `${ip}:${email}`;
  },
});

export const aiRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 60, // 60 AI requests per minute
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => {
    const userId = req.user?.id;
    if (userId) return `user:${userId}`;
    const ip = req.ip || req.headers['x-forwarded-for']?.toString() || 'unknown';
    return `ip:${ip}`;
  },
});


