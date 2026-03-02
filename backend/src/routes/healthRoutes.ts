import { Router } from 'express';
import { healthHandler } from '../controllers/healthController';

export const healthRouter = Router();

healthRouter.get('/', healthHandler);

