import { prisma } from '../config/prisma';
import { Plan } from '@prisma/client';

export async function getTotalUsers() {
  const total = await prisma.user.count();
  const pro = await prisma.user.count({ where: { plan: Plan.PRO } });
  const free = total - pro;
  return { total, free, pro };
}

export async function getRevenueStats() {
  // Approximate MRR based on active PRO subscriptions and a flat price
  const activeProSubs = await prisma.subscription.count({
    where: { plan: Plan.PRO, status: 'active' },
  });
  const assumedPricePerMonth = 49; // USD; adjust as needed
  const mrr = activeProSubs * assumedPricePerMonth;
  return {
    activeProSubs,
    assumedPricePerMonth,
    mrr,
  };
}

export async function getDailyAiUsage() {
  const today = new Date();
  const dateOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const usage = await prisma.usageAnalytics.findMany({
    where: { date: dateOnly },
  });
  const totalTokens = usage.reduce((sum, u) => sum + u.totalTokens, 0);
  const totalRequests = usage.reduce((sum, u) => sum + u.totalRequests, 0);
  return {
    date: dateOnly,
    totalTokens,
    totalRequests,
    perUser: usage,
  };
}

export async function banUser(userId: string) {
  return prisma.user.update({
    where: { id: userId },
    data: { isBanned: true },
  });
}

export async function unbanUser(userId: string) {
  return prisma.user.update({
    where: { id: userId },
    data: { isBanned: false },
  });
}

export async function adjustUserCredits(userId: string, delta: number) {
  return prisma.user.update({
    where: { id: userId },
    data: { credits: { increment: delta } },
  });
}

export async function getModelUsageAnalytics() {
  const today = new Date();
  const dateOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const all = await prisma.modelUsage.findMany({
    where: { date: dateOnly },
  });
  const grouped: Record<
    string,
    {
      totalTokens: number;
      totalRequests: number;
      successCount: number;
      errorCount: number;
      performanceScore: number;
    }
  > = {};
  for (const row of all) {
    if (!grouped[row.model]) {
      grouped[row.model] = {
        totalTokens: 0,
        totalRequests: 0,
        successCount: 0,
        errorCount: 0,
        performanceScore: 0,
      };
    }
    grouped[row.model].totalTokens += row.totalTokens;
    grouped[row.model].totalRequests += row.totalRequests;
    grouped[row.model].successCount += row.successCount;
    grouped[row.model].errorCount += row.errorCount;
  }
  for (const model of Object.keys(grouped)) {
    const stats = grouped[model];
    const total = stats.successCount + stats.errorCount;
    const successRate = total > 0 ? stats.successCount / total : 0;
    stats.performanceScore = Math.round(successRate * 100);
  }
  return grouped;
}


