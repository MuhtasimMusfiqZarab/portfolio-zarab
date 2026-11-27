
import { listBlogsByAuthor } from '@/lib/content';
import { requireAdmin } from '@/utils/apiAuth';
import type { NextApiRequest, NextApiResponse } from 'next';
import { respondWithApiError } from '@/utils/apiError';

export default async function getUserBlogs(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({error: 'Method not allowed'});
  }

  try {
    const user = await requireAdmin(req);
    if (typeof user.sub !== 'string') {
      return res.status(400).json({error: 'User identity is missing'});
    }
    return res.status(200).json(await listBlogsByAuthor(user.sub));
  } catch (error) {
    return respondWithApiError(error, res);
  }
}
