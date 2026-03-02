import { randomBytes } from 'crypto';
import { Role, Plan } from '@prisma/client';
import { prisma } from '../config/prisma';
import { env } from '../config/env';
import { hashPassword, comparePassword } from '../utils/password';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt';
import { AppError, AuthError } from '../utils/errors';

function generateTokenString(length = 32): string {
  return randomBytes(length).toString('hex');
}

export async function registerUser(params: {
  name?: string;
  email: string;
  password: string;
}): Promise<{
  user: { id: string; email: string; name: string | null; role: Role; plan: Plan; credits: number };
  accessToken: string;
  refreshToken: string;
  emailVerificationToken: string;
}> {
  const { email, password, name } = params;

  const existing = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (existing) {
    throw new AppError('Email already in use', 400);
  }

  const passwordHash = await hashPassword(password);
  const user = await prisma.user.create({
    data: {
      email: email.toLowerCase(),
      name: name ?? null,
      passwordHash,
      role: Role.USER,
      plan: Plan.FREE,
      credits: env.FREE_DAILY_CREDITS,
    },
  });

  const tokenString = generateTokenString(24);
  const emailToken = await prisma.emailVerificationToken.create({
    data: {
      token: tokenString,
      userId: user.id,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24), // 24h
    },
  });

  const { accessToken, refreshToken } = await issueTokensForUser(user.id, user.role, user.plan);

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      plan: user.plan,
      credits: user.credits,
    },
    accessToken,
    refreshToken,
    emailVerificationToken: emailToken.token,
  };
}

export async function loginUser(params: {
  email: string;
  password: string;
}): Promise<{
  user: { id: string; email: string; name: string | null; role: Role; plan: Plan; credits: number };
  accessToken: string;
  refreshToken: string;
}> {
  const { email, password } = params;
  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (!user) {
    throw new AuthError('Invalid credentials');
  }

  if (user.isBanned) {
    throw new AuthError('User is banned');
  }

  const valid = await comparePassword(password, user.passwordHash);
  if (!valid) {
    throw new AuthError('Invalid credentials');
  }

  const { accessToken, refreshToken } = await issueTokensForUser(user.id, user.role, user.plan);

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      plan: user.plan,
      credits: user.credits,
    },
    accessToken,
    refreshToken,
  };
}

async function issueTokensForUser(userId: string, role: Role, plan: Plan): Promise<{
  accessToken: string;
  refreshToken: string;
}> {
  const refreshTokenId = generateTokenString(16);
  const accessToken = signAccessToken({
    sub: userId,
    role,
    plan,
  });
  const refreshToken = signRefreshToken({
    sub: userId,
    role,
    plan,
    tokenId: refreshTokenId,
  });

  const tokenHash = await hashPassword(refreshToken);

  await prisma.refreshToken.create({
    data: {
      id: refreshTokenId,
      tokenHash,
      userId,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), // 7 days
    },
  });

  return { accessToken, refreshToken };
}

export async function refreshTokens(params: {
  refreshToken: string;
}): Promise<{ accessToken: string; refreshToken: string }> {
  const { refreshToken } = params;
  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    throw new AuthError('Invalid refresh token');
  }

  const tokenRecord = await prisma.refreshToken.findUnique({
    where: { id: payload.tokenId },
  });

  if (!tokenRecord || tokenRecord.revokedAt || tokenRecord.expiresAt < new Date()) {
    throw new AuthError('Refresh token expired or revoked');
  }

  const matches = await comparePassword(refreshToken, tokenRecord.tokenHash);
  if (!matches) {
    throw new AuthError('Invalid refresh token');
  }

  // rotate token: revoke old, issue new
  await prisma.refreshToken.update({
    where: { id: tokenRecord.id },
    data: { revokedAt: new Date() },
  });

  return issueTokensForUser(payload.sub, payload.role as Role, payload.plan as Plan);
}

export async function logoutUser(params: { refreshToken: string }): Promise<void> {
  const { refreshToken } = params;
  try {
    const payload = verifyRefreshToken(refreshToken);
    await prisma.refreshToken.updateMany({
      where: { id: payload.tokenId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  } catch {
    // ignore invalid token on logout for idempotency
  }
}

export async function requestEmailVerification(userId: string): Promise<{ token: string }> {
  const tokenString = generateTokenString(24);

  const token = await prisma.emailVerificationToken.create({
    data: {
      token: tokenString,
      userId,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24),
    },
  });

  return { token: token.token };
}

export async function verifyEmail(token: string): Promise<void> {
  const record = await prisma.emailVerificationToken.findUnique({
    where: { token },
  });

  if (!record || record.usedAt || record.expiresAt < new Date()) {
    throw new AppError('Invalid or expired verification token', 400);
  }

  await prisma.$transaction([
    prisma.user.update({
      where: { id: record.userId },
      data: { isEmailVerified: true },
    }),
    prisma.emailVerificationToken.update({
      where: { id: record.id },
      data: { usedAt: new Date() },
    }),
  ]);
}

export async function requestPasswordReset(email: string): Promise<{ token: string }> {
  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (!user) {
    // do not reveal existence
    return { token: '' };
  }

  const tokenString = generateTokenString(24);
  const token = await prisma.passwordResetToken.create({
    data: {
      token: tokenString,
      userId: user.id,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60), // 1 hour
    },
  });

  return { token: token.token };
}

export async function resetPassword(token: string, newPassword: string): Promise<void> {
  const record = await prisma.passwordResetToken.findUnique({
    where: { token },
  });

  if (!record || record.usedAt || record.expiresAt < new Date()) {
    throw new AppError('Invalid or expired reset token', 400);
  }

  const newHash = await hashPassword(newPassword);

  await prisma.$transaction([
    prisma.user.update({
      where: { id: record.userId },
      data: { passwordHash: newHash },
    }),
    prisma.passwordResetToken.update({
      where: { id: record.id },
      data: { usedAt: new Date() },
    }),
  ]);
}

