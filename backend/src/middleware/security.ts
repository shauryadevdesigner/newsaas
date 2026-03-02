import helmet from 'helmet';
import cors from 'cors';
import type { Application } from 'express';
import { env } from '../config/env';

export function applySecurityMiddleware(app: Application): void {
  app.use(
    helmet({
      contentSecurityPolicy: env.NODE_ENV === 'production' ? undefined : false,
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    }),
  );

  app.use(
    cors({
      origin: env.CLIENT_ORIGIN,
      credentials: true,
    }),
  );
}

