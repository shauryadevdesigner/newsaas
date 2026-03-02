import { Router } from 'express';
import { aiChatHandler, aiChatStreamHandler, aiPromptImproveHandler } from '../controllers/aiController';
import { authMiddleware, requireAuth } from '../middleware/auth';
import { aiRateLimiter } from '../middleware/rateLimit';

export const aiRouter = Router();

aiRouter.post('/chat', authMiddleware, requireAuth, aiRateLimiter, aiChatHandler);
aiRouter.post('/chat/stream', authMiddleware, requireAuth, aiRateLimiter, aiChatStreamHandler);
aiRouter.post('/prompt/suggest', authMiddleware, requireAuth, aiRateLimiter, aiPromptImproveHandler);


