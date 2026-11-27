import type { AuthUser } from '@/types/app';

const isAuthorized = (user: AuthUser | null | undefined, role: string) => {
  const roles = user?.[process.env.AUTH0_NAMESPACE + '/roles'];
  return Array.isArray(roles) && roles.includes(role);
};

export { isAuthorized };
