
import axios from 'axios';
import { useApiHandler, fetcher } from 'actions';
import useSWR from 'swr';
import type { Portfolio } from '@/types/app';

const createPortfolio = (data: Partial<Portfolio>) => axios.post<Portfolio>('/api/v1/portfolios', data);
const updatePortfolio = (id: string, data: Partial<Portfolio>) => axios.patch<Portfolio>(`/api/v1/portfolios/${id}`, data);
const deletePortfolio = (id: string) => axios.delete<Portfolio>(`/api/v1/portfolios/${id}`);

export const useCreatePortfolio = () => useApiHandler(createPortfolio);
export const useUpdatePortfolio = () => useApiHandler(updatePortfolio);
export const useDeletePortfolio = () => useApiHandler(deletePortfolio);

export const useGetPortfolio = (id?: string | string[]) => {
  const { data, error, ...rest} = useSWR<Portfolio>(id ? `/api/v1/portfolios/${id}` : null, fetcher);
  return { data, error, loading: !data && !error, ...rest};
}
