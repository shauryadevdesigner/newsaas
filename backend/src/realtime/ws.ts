import type { WebSocket } from 'ws';
import { WebSocketServer } from 'ws';
import type { IncomingMessage } from 'http';
import type { Server } from 'http';
import { verifyAccessToken } from '../utils/jwt';
import { logger } from '../config/logger';

type AuthedSocket = WebSocket & {
  userId?: string;
};

const userSockets = new Map<string, Set<AuthedSocket>>();

export function initWebSocketServer(server: Server): WebSocketServer {
  const wss = new WebSocketServer({ server, path: '/realtime' });

  wss.on('connection', (ws: AuthedSocket, req: IncomingMessage) => {
    try {
      const url = new URL(req.url ?? '', 'http://localhost');
      const token = url.searchParams.get('token');
      if (!token) {
        ws.close(4001, 'Missing token');
        return;
      }
      const payload = verifyAccessToken(token);
      ws.userId = payload.sub;

      let set = userSockets.get(payload.sub);
      if (!set) {
        set = new Set();
        userSockets.set(payload.sub, set);
      }
      set.add(ws);

      ws.on('close', () => {
        const sockets = userSockets.get(payload.sub);
        if (sockets) {
          sockets.delete(ws);
          if (sockets.size === 0) {
            userSockets.delete(payload.sub);
          }
        }
      });
    } catch (err) {
      logger.warn({ err }, 'WebSocket auth failed');
      ws.close(4002, 'Invalid token');
    }
  });

  return wss;
}

export function broadcastToUser(userId: string, message: unknown): void {
  const sockets = userSockets.get(userId);
  if (!sockets) return;
  const payload = JSON.stringify(message);
  for (const ws of sockets) {
    if (ws.readyState === ws.OPEN) {
      ws.send(payload);
    }
  }
}

