
import PortfolioApi from '@/lib/api/portfolios';
import { getAccessToken } from '@/utils/auth0';
import type { NextApiRequest, NextApiResponse } from 'next';
import { respondWithApiError } from '@/utils/apiError';

export default async function handlePortfolio(req: NextApiRequest, res: NextApiResponse) {
  const id = Array.isArray(req.query.id) ? req.query.id[0] : req.query.id;
  if (!id) return res.status(400).json({error: 'Portfolio ID is required'});

  if (req.method === 'GET') {
    const json = await new PortfolioApi().getById(id);
    return res.json(json.data);
  }

  if (req.method === 'PATCH') {
    try {
      const accessToken = await getAccessToken(req);
      if (!accessToken) {
        return res.status(401).json({error: 'Authentication required'});
      }
      const json = await new PortfolioApi(accessToken).update(id, req.body);
      return res.json(json.data);
    } catch(error) {
      return respondWithApiError(error, res);
    }
  }

  if (req.method === 'DELETE') {
    const accessToken = await getAccessToken(req);
    if (!accessToken) {
      return res.status(401).json({error: 'Authentication required'});
    }
    const json = await new PortfolioApi(accessToken).delete(id);
    return res.json(json.data);
  }
}
