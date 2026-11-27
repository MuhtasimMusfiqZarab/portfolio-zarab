
import { useState } from 'react';
import type { AxiosResponse } from 'axios';

export const fetcher = (url: string) =>
  fetch(url).then(async res => {
    const result = await res.json();

    if (res.status !== 200) {
      return Promise.reject(result);
    } else {
      return result;
    }
  });

interface RequestState<Result> {
  error: string | null;
  data: Result | null;
  loading: boolean;
}

export function useApiHandler<Arguments extends unknown[], Result>(
  apiCall: (...args: Arguments) => Promise<AxiosResponse<Result>>
) {
  const [reqState, setReqState] = useState({
    error: null as string | null,
    data: null as Result | null,
    loading: false
  });

  const handler = async (...data: Arguments): Promise<Result> => {
    setReqState({error: null, data: null, loading: true});
    try {
      const json = await apiCall(...data);
      setReqState({error: null, data: json.data, loading: false});
      return json.data;
    } catch(error) {
      const message = error instanceof Error ? error.message : 'Ooops, something went wrong...';
      setReqState({error: message, data: null, loading: false});
      throw message;
    }
  }

  return [handler, {...reqState}] as const satisfies readonly [
    (...args: Arguments) => Promise<Result>,
    RequestState<Result>
  ];
}
