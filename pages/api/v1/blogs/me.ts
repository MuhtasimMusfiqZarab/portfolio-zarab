
import { getAccessToken } from 'utils/auth0';
import BlogApi from 'lib/api/blogs';
import type { NextApiRequest, NextApiResponse } from 'next';
import { respondWithApiError } from '@/utils/apiError';

export default async function getUserBlogs(req: NextApiRequest, res: NextApiResponse) {
  try {
    const accessToken = await getAccessToken(req);
    if (!accessToken) {
      return res.status(401).json({error: 'Authentication required'});
    }
    const json = await new BlogApi(accessToken).getByUser();
    return res.json(json.data);
  } catch(error) {
    return respondWithApiError(error, res);
  }
}
