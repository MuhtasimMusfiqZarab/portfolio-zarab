
import { deletePortfolio, getPortfolio, updatePortfolio } from '@/lib/content';
import { requireAdmin } from '@/utils/apiAuth';
import type { NextApiRequest, NextApiResponse } from 'next';
import { respondWithApiError } from '@/utils/apiError';

export default async function handlePortfolio(req: NextApiRequest, res: NextApiResponse) {
  const id = Array.isArray(req.query.id) ? req.query.id[0] : req.query.id;
  if (!id) return res.status(400).json({error: 'Portfolio ID is required'});

  try {
    if (req.method === 'GET') {
      return res.status(200).json(await getPortfolio(id));
    }
    if (req.method === 'PATCH') {
      await requireAdmin(req);
      return res.status(200).json(await updatePortfolio(id, req.body));
    }
    if (req.method === 'DELETE') {
      await requireAdmin(req);
      return res.status(200).json(await deletePortfolio(id));
    }

    res.setHeader('Allow', ['GET', 'PATCH', 'DELETE']);
    return res.status(405).json({error: 'Method not allowed'});
  } catch (error) {
    return respondWithApiError(error, res);
  }
}
