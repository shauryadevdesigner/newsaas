import type { Request, Response, NextFunction } from 'express';
import {
  adjustUserCredits,
  banUser,
  getDailyAiUsage,
  getModelUsageAnalytics,
  getRevenueStats,
  getTotalUsers,
  unbanUser,
} from '../services/adminService';
import { sendSuccess } from '../utils/response';

export async function totalUsersHandler(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const stats = await getTotalUsers();
    sendSuccess(res, stats);
  } catch (err) {
    next(err);
  }
}

export async function revenueStatsHandler(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const stats = await getRevenueStats();
    sendSuccess(res, stats);
  } catch (err) {
    next(err);
  }
}

export async function dailyAiUsageHandler(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const stats = await getDailyAiUsage();
    sendSuccess(res, stats);
  } catch (err) {
    next(err);
  }
}

export async function modelUsageAnalyticsHandler(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const stats = await getModelUsageAnalytics();
    sendSuccess(res, stats);
  } catch (err) {
    next(err);
  }
}

export async function banUserHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;
    const user = await banUser(id);
    sendSuccess(res, { id: user.id, isBanned: user.isBanned });
  } catch (err) {
    next(err);
  }
}

export async function unbanUserHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;
    const user = await unbanUser(id);
    sendSuccess(res, { id: user.id, isBanned: user.isBanned });
  } catch (err) {
    next(err);
  }
}

export async function adjustCreditsHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;
    const { delta } = req.body as { delta: number };
    const user = await adjustUserCredits(id, delta);
    sendSuccess(res, { id: user.id, credits: user.credits });
  } catch (err) {
    next(err);
  }
}

