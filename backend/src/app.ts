import express from 'express';
import morgan from 'morgan';
import { json } from 'express';
import { applySecurityMiddleware } from './middleware/security';
import { errorHandler } from './middleware/errorHandler';
import { authRouter } from './routes/authRoutes';
import { aiRouter } from './routes/aiRoutes';
import { adminRouter } from './routes/adminRoutes';
import { userRouter } from './routes/userRoutes';
import { healthRouter } from './routes/healthRoutes';
import { webhookRouter } from './routes/webhookRoutes';
import { apiKeyMiddleware } from './middleware/apiKey';

export function createApp() {
  const app = express();

  applySecurityMiddleware(app);

  app.use(morgan('dev'));
  app.use(json({ limit: '1mb' }));

  // API key auth can populate req.user early
  app.use(apiKeyMiddleware);

  app.use('/health', healthRouter);
  app.use('/api/auth', authRouter);
  app.use('/api/ai', aiRouter);
  app.use('/api/admin', adminRouter);
  app.use('/api/user', userRouter);
  app.use('/api/webhooks', webhookRouter);

  app.use(errorHandler);

  return app;
}

