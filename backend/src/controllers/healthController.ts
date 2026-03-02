import type { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/prisma';
import { redisClient } from '../config/redis';
import { env } from '../config/env';
import { sendSuccess } from '../utils/response';

export async function healthHandler(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dbCheck = prisma.$queryRaw`SELECT 1`;
    const redisCheck = redisClient.ping();

    const [dbResult, redisResult] = await Promise.allSettled([dbCheck, redisCheck]);

    const dbHealthy = dbResult.status === 'fulfilled';
    const redisHealthy = redisResult.status === 'fulfilled' && redisResult.value === 'PONG';

    const status = dbHealthy && redisHealthy ? 'ok' : 'degraded';

    sendSuccess(res, {
      status,
      db: dbHealthy ? 'ok' : 'error',
      redis: redisHealthy ? 'ok' : 'error',
      env: env.NODE_ENV,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
}

