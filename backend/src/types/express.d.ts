import type { Role, Plan } from '@prisma/client';

declare module 'express-serve-static-core' {
  interface Request {
    user?: {
      id: string;
      role: Role;
      plan: Plan;
    };
    apiKeyUserId?: string;
  }
}

