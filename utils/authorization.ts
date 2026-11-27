import type { AuthUser } from '@/types/app';

const adminEmail = process.env.AUTH0_ADMIN_EMAIL?.trim().toLowerCase();

const isAuthorized = (user: AuthUser | null | undefined, role: string) => {
  return role === 'admin'
    && Boolean(adminEmail)
    && user?.email_verified === true
    && user.email?.trim().toLowerCase() === adminEmail;
};

export { isAuthorized };
