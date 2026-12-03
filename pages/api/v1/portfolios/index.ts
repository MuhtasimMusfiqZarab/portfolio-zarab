

import { createPortfolio, listPortfolios } from '@/lib/content';
import { requireAdmin } from '@/utils/apiAuth';
import type { NextApiRequest, NextApiResponse } from 'next';
import { respondWithApiError } from '@/utils/apiError';
import type { PortfolioKind } from '@/types/app';

export default async function handlePortfolios(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'GET') {
      const {kind} = req.query;
      if (kind !== undefined && kind !== 'experience' && kind !== 'project') {
        return res.status(400).json({error: 'Portfolio kind must be experience or project'});
      }
      return res.status(200).json(await listPortfolios(kind as PortfolioKind | undefined));
    }
    if (req.method === 'POST') {
      await requireAdmin(req);
      return res.status(201).json(await createPortfolio(req.body));
    }

    res.setHeader('Allow', ['GET', 'POST']);
    return res.status(405).json({error: 'Method not allowed'});
  } catch (error) {
    return respondWithApiError(error, res);
  }
}
