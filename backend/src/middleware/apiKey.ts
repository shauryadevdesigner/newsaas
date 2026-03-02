import type { NextFunction, Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { AuthError } from '../utils/errors';
import { comparePassword } from '../utils/password';

// Simple API key auth using hashed keys stored in ApiKey.keyHash (bcrypt)
export async function apiKeyMiddleware(req: Request, _res: Response, next: NextFunction): Promise<void> {
  try {
    const apiKey = (req.headers['x-api-key'] as string | undefined) ?? undefined;
    if (!apiKey) {
      next();
      return;
    }

    const apiKeys = await prisma.apiKey.findMany({
      where: { isActive: true },
    });

    for (const key of apiKeys) {
      const match = await comparePassword(apiKey, key.keyHash);
      if (match) {
        req.apiKeyUserId = key.userId;
        const user = await prisma.user.findUnique({ where: { id: key.userId } });
        if (!user) {
          throw new AuthError('API key user not found');
        }
        if (user.isBanned) {
          throw new AuthError('User is banned');
        }
        req.user = {
          id: user.id,
          role: user.role,
          plan: user.plan,
        };

        await prisma.apiKey.update({
          where: { id: key.id },
          data: { lastUsedAt: new Date() },
        });

        break;
      }
    }

    next();
  } catch (err) {
    next(err);
  }
}

