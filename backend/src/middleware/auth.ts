import type { NextFunction, Request, Response } from 'express';
import { Role } from '@prisma/client';
import { verifyAccessToken } from '../utils/jwt';
import { prisma } from '../config/prisma';
import { AuthError, ForbiddenError } from '../utils/errors';

export async function authMiddleware(req: Request, _res: Response, next: NextFunction): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      throw new AuthError('Missing authorization header');
    }

    const token = authHeader.substring('Bearer '.length);
    const payload = verifyAccessToken(token);

    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
    });

    if (!user) {
      throw new AuthError('User not found');
    }

    if (user.isBanned) {
      throw new ForbiddenError('User is banned');
    }

    req.user = {
      id: user.id,
      role: user.role,
      plan: user.plan,
    };

    next();
  } catch (err) {
    next(err);
  }
}

export function requireAuth(req: Request, _res: Response, next: NextFunction): void {
  if (!req.user) {
    next(new AuthError());
    return;
  }
  next();
}

export function requireAdmin(req: Request, _res: Response, next: NextFunction): void {
  if (!req.user) {
    next(new AuthError());
    return;
  }
  if (req.user.role !== Role.ADMIN) {
    next(new ForbiddenError());
    return;
  }
  next();
}

