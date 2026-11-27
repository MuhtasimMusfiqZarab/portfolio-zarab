

import PortfolioApi from '@/lib/api/portfolios';
import { getAccessToken } from '@/utils/auth0';
import type { NextApiRequest, NextApiResponse } from 'next';
import { respondWithApiError } from '@/utils/apiError';

export default async function createPortfolio(req: NextApiRequest, res: NextApiResponse) {
  try {
    const accessToken = await getAccessToken(req);
    if (!accessToken) {
      return res.status(401).json({error: 'Authentication required'});
    }
    const json = await new PortfolioApi(accessToken).create(req.body);
    return res.json(json.data);
  } catch(error) {
    return respondWithApiError(error, res);
  }
}
