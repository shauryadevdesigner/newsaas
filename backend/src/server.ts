import http from 'http';
import { createApp } from './app';
import { env } from './config/env';
import { logger } from './config/logger';
import { initRedis } from './config/redis';
import { initWebSocketServer } from './realtime/ws';
import { createHeavyAiWorker } from './config/queue';
import { runAiRequest } from './services/aiService';

async function bootstrap() {
  const app = createApp();
  const server = http.createServer(app);

  initWebSocketServer(server);

  await initRedis().catch((err) => {
    logger.error({ err }, 'Failed to connect to Redis');
  });

  // Start worker for heavy AI jobs (uses same process here; can be separated if needed)
  createHeavyAiWorker(async (data) => {
    await runAiRequest({
      userId: data.userId,
      prompt: data.prompt,
      model: data.model,
      maxTokens: 4096,
    });
  });

  const port = env.PORT;
  server.listen(port, () => {
    logger.info(`Server listening on port ${port}`);
  });
}

bootstrap().catch((err) => {
  logger.error({ err }, 'Fatal error during bootstrap');
  process.exit(1);
});

