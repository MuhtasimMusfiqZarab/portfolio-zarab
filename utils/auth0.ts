import { Auth0Client } from '@auth0/nextjs-auth0/server';
import { isAuthorized } from '@/utils/authorization';
import type { GetServerSidePropsContext, GetServerSidePropsResult } from 'next';
import type { NextApiRequest, NextApiResponse } from 'next';
import type { AuthUser } from '@/types/app';

const auth0 = new Auth0Client({
  domain: process.env.AUTH0_DOMAIN || process.env.AUTH0_ISSUER_BASE_URL,
  appBaseUrl: process.env.AUTH0_BASE_URL,
  authorizationParameters: {
    audience: process.env.AUTH0_AUDIENCE,
    scope: 'openid profile email'
  }
});

export const authorizeUser = async (req: NextApiRequest, res: NextApiResponse): Promise<AuthUser | null> => {
  const session = await auth0.getSession(req);
  if (!session || !session.user) {
    res.writeHead(302, {
      Location: '/auth/login'
    });
    res.end();
    return null;
  }

  return session.user;
};

type ServerPageData = Record<string, unknown>;

export const withAuth = <Data extends ServerPageData = ServerPageData>(
  getData?: (context: GetServerSidePropsContext, user: AuthUser) => Promise<Data> | Data
) => (role?: string) => async (
  context: GetServerSidePropsContext
): Promise<GetServerSidePropsResult<Data & {user: AuthUser}>> => {
  const {req, res} = context;
  const session = await auth0.getSession(req);
  if (!session || !session.user || (role && !isAuthorized(session.user, role))) {
    return {
      redirect: {
        destination: '/auth/login',
        permanent: false
      }
    };
  }

  const data = getData ? await getData(context, session.user) : {} as Data;
  return {props: {user: session.user, ...data}};
};

export const getAccessToken = async (req: NextApiRequest) => {
  const session = await auth0.getSession(req);
  return session?.tokenSet?.accessToken;
};

export default auth0;
