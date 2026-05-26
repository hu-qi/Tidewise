import type { TenantContext } from '../middleware/tenant.js';

export interface AuthenticatedUser {
  id: string;
  email?: string;
  roles: string[];
  tenantIds: string[];
}

declare global {
  namespace Express {
    interface Request {
      tenant?: TenantContext;
      user?: AuthenticatedUser;
    }
  }
}

export {};
