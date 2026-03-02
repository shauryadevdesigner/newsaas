import { prisma } from '../config/prisma';

export async function recordUsageAnalytics(params: {
  userId: string;
  model: string;
  tokensUsed: number;
  success: boolean;
}): Promise<void> {
  const { userId, model, tokensUsed, success } = params;
  const now = new Date();
  const dateOnly = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  await prisma.$transaction(async (tx) => {
    await tx.usageAnalytics.upsert({
      where: {
        userId_date: {
          userId,
          date: dateOnly,
        },
      },
      update: {
        totalTokens: { increment: tokensUsed },
        totalRequests: { increment: 1 },
        successCount: { increment: success ? 1 : 0 },
        errorCount: { increment: success ? 0 : 1 },
      },
      create: {
        userId,
        date: dateOnly,
        totalTokens: tokensUsed,
        totalRequests: 1,
        successCount: success ? 1 : 0,
        errorCount: success ? 0 : 1,
      },
    });

    await tx.modelUsage.upsert({
      where: {
        model_date_userId: {
          model,
          date: dateOnly,
          userId,
        },
      },
      update: {
        totalTokens: { increment: tokensUsed },
        totalRequests: { increment: 1 },
        successCount: { increment: success ? 1 : 0 },
        errorCount: { increment: success ? 0 : 1 },
      },
      create: {
        model,
        date: dateOnly,
        userId,
        totalTokens: tokensUsed,
        totalRequests: 1,
        successCount: success ? 1 : 0,
        errorCount: success ? 0 : 1,
      },
    });
  });
}

