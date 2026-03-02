import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { logger } from '../config/logger';
import { AppError } from '../utils/errors';
import { sendError } from '../utils/response';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction): void {
  if (res.headersSent) {
    return;
  }

  if (err instanceof AppError) {
    logger.warn({ err, path: req.path }, 'AppError');
    sendError(res, err.message, err.statusCode);
    return;
  }

  if (err instanceof ZodError) {
    logger.warn({ issues: err.issues, path: req.path }, 'Validation error');
    sendError(res, 'Validation error', 400, err.issues);
    return;
  }

  logger.error({ err, path: req.path }, 'Unexpected error');
  sendError(res, 'Internal server error', 500);
}

