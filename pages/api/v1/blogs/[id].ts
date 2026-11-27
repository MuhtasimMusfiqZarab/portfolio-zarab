
import { getBlog, updateBlog } from '@/lib/content';
import auth0 from '@/utils/auth0';
import { isAuthorized } from '@/utils/authorization';
import { requireAdmin } from '@/utils/apiAuth';
import type { NextApiRequest, NextApiResponse } from 'next';
import { respondWithApiError } from '@/utils/apiError';

export default async function handleBlog(req: NextApiRequest, res: NextApiResponse) {
  const id = Array.isArray(req.query.id) ? req.query.id[0] : req.query.id;
  if (!id) return res.status(400).json({error: 'Blog ID is required'});

  try {
    if (req.method === 'GET') {
      const session = await auth0.getSession(req);
      const includePrivate = Boolean(session?.user && isAuthorized(session.user, 'admin'));
      return res.status(200).json(await getBlog(id, includePrivate));
    }
    if (req.method === 'PATCH') {
      await requireAdmin(req);
      return res.status(200).json(await updateBlog(id, req.body));
    }

    res.setHeader('Allow', ['GET', 'PATCH']);
    return res.status(405).json({error: 'Method not allowed'});
  } catch (error) {
    return respondWithApiError(error, res);
  }
}
