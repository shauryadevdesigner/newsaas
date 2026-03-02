import { Queue, Worker, JobsOptions } from 'bullmq';
import { redisClient } from './redis';
import { env } from './env';
import { logger } from './logger';

export type HeavyAiJobData = {
  userId: string;
  prompt: string;
  model?: string;
};

export const heavyAiQueue = new Queue<HeavyAiJobData>('heavy-ai', {
  connection: {
    url: env.REDIS_URL,
  },
});

export async function enqueueHeavyAiJob(data: HeavyAiJobData, options?: JobsOptions) {
  return heavyAiQueue.add('heavy-ai-job', data, {
    removeOnComplete: true,
    removeOnFail: 100,
    attempts: 2,
    backoff: {
      type: 'exponential',
      delay: 3000,
    },
    ...options,
  });
}

export function createHeavyAiWorker(
  processor: (data: HeavyAiJobData) => Promise<void>,
): Worker<HeavyAiJobData> {
  const worker = new Worker<HeavyAiJobData>(
    'heavy-ai',
    async (job) => {
      await redisClient.connect().catch(() => undefined);
      await processor(job.data);
    },
    {
      connection: {
        url: env.REDIS_URL,
      },
    },
  );

  worker.on('failed', (job, err) => {
    logger.error({ jobId: job?.id, err }, 'Heavy AI job failed');
  });

  worker.on('completed', (job) => {
    logger.info({ jobId: job.id }, 'Heavy AI job completed');
  });

  return worker;
}

