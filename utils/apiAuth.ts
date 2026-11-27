import type { NextApiRequest } from 'next';
import auth0 from '@/utils/auth0';
import { ApiError } from '@/lib/content';
import { isAuthorized } from '@/utils/authorization';
import type { AuthUser } from '@/types/app';

export async function requireAdmin(req: NextApiRequest): Promise<AuthUser> {
  const session = await auth0.getSession(req);
  if (!session?.user) throw new ApiError(401, 'Authentication required');
  if (!isAuthorized(session.user, 'admin')) throw new ApiError(403, 'Administrator access required');
  return session.user;
}
