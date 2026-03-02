import { Router } from 'express';
import {
  adjustCreditsHandler,
  banUserHandler,
  dailyAiUsageHandler,
  modelUsageAnalyticsHandler,
  revenueStatsHandler,
  totalUsersHandler,
  unbanUserHandler,
} from '../controllers/adminController';
import { authMiddleware, requireAdmin } from '../middleware/auth';

export const adminRouter = Router();

adminRouter.use(authMiddleware, requireAdmin);

adminRouter.get('/stats/users', totalUsersHandler);
adminRouter.get('/stats/revenue', revenueStatsHandler);
adminRouter.get('/stats/ai-daily', dailyAiUsageHandler);
adminRouter.get('/stats/models', modelUsageAnalyticsHandler);

adminRouter.post('/users/:id/ban', banUserHandler);
adminRouter.post('/users/:id/unban', unbanUserHandler);
adminRouter.post('/users/:id/credits', adjustCreditsHandler);

