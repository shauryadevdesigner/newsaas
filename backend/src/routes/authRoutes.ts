import { Router } from 'express';
import {
  loginHandler,
  logoutHandler,
  refreshHandler,
  registerHandler,
  requestEmailVerificationHandler,
  requestPasswordResetHandler,
  resetPasswordHandler,
  verifyEmailHandler,
} from '../controllers/authController';
import { loginRateLimiter } from '../middleware/rateLimit';
import { authMiddleware, requireAuth } from '../middleware/auth';

export const authRouter = Router();

authRouter.post('/register', registerHandler);
authRouter.post('/login', loginRateLimiter, loginHandler);
authRouter.post('/refresh', refreshHandler);
authRouter.post('/logout', logoutHandler);

authRouter.post('/email/request', authMiddleware, requireAuth, requestEmailVerificationHandler);
authRouter.post('/email/verify', verifyEmailHandler);

authRouter.post('/password/request-reset', requestPasswordResetHandler);
authRouter.post('/password/reset', resetPasswordHandler);

