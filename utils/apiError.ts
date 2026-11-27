import type { NextApiResponse } from 'next';

export function respondWithApiError(error: unknown, res: NextApiResponse) {
  let status = 500;
  let body: unknown = {
    error: error instanceof Error ? error.message : 'Unexpected server error'
  };

  if (typeof error === 'object' && error !== null) {
    const errorStatus = Reflect.get(error, 'status');
    if (typeof errorStatus === 'number' && errorStatus >= 400 && errorStatus < 600) {
      status = errorStatus;
    }

    const response = Reflect.get(error, 'response');
    if (typeof response === 'object' && response !== null) {
      const responseStatus = Reflect.get(response, 'status');
      if (typeof responseStatus === 'number' && responseStatus >= 400 && responseStatus < 600) {
        status = responseStatus;
      }

      const responseBody = Reflect.get(response, 'data');
      if (responseBody !== undefined) body = responseBody;
    }
  }

  return res.status(status).json(body);
}
