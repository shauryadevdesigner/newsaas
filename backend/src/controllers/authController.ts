import type { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import {
  loginUser,
  refreshTokens,
  registerUser,
  logoutUser,
  requestEmailVerification,
  verifyEmail,
  requestPasswordReset,
  resetPassword,
} from '../services/authService';
import { sendSuccess } from '../utils/response';

const registerSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  email: z.string().email(),
  password: z.string().min(8).max(100),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(100),
});

const refreshSchema = z.object({
  refreshToken: z.string().min(1),
});

const verifyEmailSchema = z.object({
  token: z.string().min(1),
});

const requestResetSchema = z.object({
  email: z.string().email(),
});

const resetPasswordSchema = z.object({
  token: z.string().min(1),
  newPassword: z.string().min(8).max(100),
});

export async function registerHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const body = registerSchema.parse(req.body);
    const result = await registerUser(body);
    // NOTE: emailVerificationToken should be sent via email in production; here we return it for integration/testing.
    sendSuccess(res, {
      user: result.user,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
      emailVerificationToken: result.emailVerificationToken,
    }, 201);
  } catch (err) {
    next(err);
  }
}

export async function loginHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const body = loginSchema.parse(req.body);
    const result = await loginUser(body);
    sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
}

export async function refreshHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const body = refreshSchema.parse(req.body);
    const tokens = await refreshTokens({ refreshToken: body.refreshToken });
    sendSuccess(res, tokens);
  } catch (err) {
    next(err);
  }
}

export async function logoutHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const body = refreshSchema.parse(req.body);
    await logoutUser({ refreshToken: body.refreshToken });
    sendSuccess(res, { success: true });
  } catch (err) {
    next(err);
  }
}

export async function requestEmailVerificationHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) {
      throw new Error('Unauthorized');
    }
    const result = await requestEmailVerification(req.user.id);
    // In production send email; here return token to frontend
    sendSuccess(res, { token: result.token });
  } catch (err) {
    next(err);
  }
}

export async function verifyEmailHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const body = verifyEmailSchema.parse(req.body);
    await verifyEmail(body.token);
    sendSuccess(res, { verified: true });
  } catch (err) {
    next(err);
  }
}

export async function requestPasswordResetHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const body = requestResetSchema.parse(req.body);
    const result = await requestPasswordReset(body.email);
    // In production send email; here return token (if any)
    sendSuccess(res, { token: result.token || undefined });
  } catch (err) {
    next(err);
  }
}

export async function resetPasswordHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const body = resetPasswordSchema.parse(req.body);
    await resetPassword(body.token, body.newPassword);
    sendSuccess(res, { reset: true });
  } catch (err) {
    next(err);
  }
}

