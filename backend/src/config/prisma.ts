import { PrismaClient } from '@prisma/client';
import { logger } from './logger';

export const prisma = new PrismaClient({
  log: ['error', 'warn'],
});

prisma.$on('error', (e) => {
  logger.error({ err: e }, 'Prisma error');
});

