import type { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/prisma';
import { Plan } from '@prisma/client';
import { sendSuccess } from '../utils/response';
import { refillCreditsForPlan } from '../services/aiService';

// Minimal Stripe-like webhook handler for subscription updates.
// Expects JSON payloads with fields similar to Stripe events.
export async function stripeWebhookHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const event = req.body as {
      type: string;
      data: { object: any };
    };

    const obj = event.data?.object ?? {};

    if (event.type === 'customer.subscription.created' || event.type === 'customer.subscription.updated') {
      const stripeSubscriptionId = obj.id as string | undefined;
      const stripeCustomerId = obj.customer as string | undefined;
      const status = obj.status as string | undefined;
      const currentPeriodEndUnix = obj.current_period_end as number | undefined;
      const priceId: string | undefined = obj.items?.data?.[0]?.price?.id;

      if (!stripeCustomerId || !stripeSubscriptionId) {
        res.status(400).json({ success: false, error: { message: 'Missing subscription identifiers' } });
        return;
      }

      const user = await prisma.user.findFirst({
        where: { email: obj.metadata?.user_email ?? undefined },
      });

      if (!user) {
        res.status(200).json({ received: true });
        return;
      }

      const plan = priceId?.includes('pro') ? Plan.PRO : Plan.FREE;

      const subscription = await prisma.subscription.upsert({
        where: { userId: user.id },
        update: {
          plan,
          status: status ?? 'active',
          currentPeriodEnd: currentPeriodEndUnix ? new Date(currentPeriodEndUnix * 1000) : null,
          stripeCustomerId,
          stripeSubscriptionId,
        },
        create: {
          userId: user.id,
          plan,
          status: status ?? 'active',
          currentPeriodEnd: currentPeriodEndUnix ? new Date(currentPeriodEndUnix * 1000) : null,
          stripeCustomerId,
          stripeSubscriptionId,
        },
      });

      if (subscription.status === 'active') {
        await refillCreditsForPlan(user.id, plan);
      }
    }

    if (event.type === 'customer.subscription.deleted') {
      const stripeSubscriptionId = obj.id as string | undefined;
      if (stripeSubscriptionId) {
        await prisma.subscription.updateMany({
          where: { stripeSubscriptionId },
          data: { status: 'canceled' },
        });
      }
    }

    sendSuccess(res, { received: true });
  } catch (err) {
    next(err);
  }
}

