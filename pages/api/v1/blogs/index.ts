

import { createBlog, listPublishedBlogs } from '@/lib/content';
import { requireAdmin } from '@/utils/apiAuth';
import type { NextApiRequest, NextApiResponse } from 'next';
import { respondWithApiError } from '@/utils/apiError';

export default async function handleBlogs(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'GET') {
      return res.status(200).json(await listPublishedBlogs());
    }
    if (req.method === 'POST') {
      const author = await requireAdmin(req);
      return res.status(201).json(await createBlog(req.body, author));
    }

    res.setHeader('Allow', ['GET', 'POST']);
    return res.status(405).json({error: 'Method not allowed'});
  } catch (error) {
    return respondWithApiError(error, res);
  }
}
