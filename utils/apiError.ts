import type { NextApiResponse } from 'next';
import { ApiError } from '@/lib/content';

export function respondWithApiError(error: unknown, res: NextApiResponse) {
  if (error instanceof ApiError) {
    return res.status(error.status).json({error: error.message});
  }

  console.error('Unhandled API error:', error);
  return res.status(500).json({error: 'Internal server error'});
}
