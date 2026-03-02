import { Router } from 'express';
import { stripeWebhookHandler } from '../controllers/webhookController';

export const webhookRouter = Router();

// Stripe usually sends raw body, but for simplicity we rely on JSON body parsing.
webhookRouter.post('/stripe', stripeWebhookHandler);

