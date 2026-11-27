
import BlogApi from '@/lib/api/blogs';
import { getAccessToken } from '@/utils/auth0';
import type { NextApiRequest, NextApiResponse } from 'next';
import { respondWithApiError } from '@/utils/apiError';

export default async function handleBlog(req: NextApiRequest, res: NextApiResponse) {
  const id = Array.isArray(req.query.id) ? req.query.id[0] : req.query.id;
  if (!id) return res.status(400).json({error: 'Blog ID is required'});

  if (req.method === 'GET') {
    const json = await new BlogApi().getById(id);
    return res.json(json.data);
  }

  if (req.method === 'PATCH') {
    try {
      const accessToken = await getAccessToken(req);
      if (!accessToken) {
        return res.status(401).json({error: 'Authentication required'});
      }
      const json = await new BlogApi(accessToken).update(id, req.body);
      return res.json(json.data);
    } catch(error) {
      return respondWithApiError(error, res);
    }
  }
}
