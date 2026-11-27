


import useSWR from 'swr';
import { fetcher } from '@/actions';
import type { AuthUser } from '@/types/app';

export const useGetUser = () => {
  const { data, error, ...rest} = useSWR<AuthUser>('/auth/profile', fetcher);
  return { data, error, loading: !data && !error, ...rest};
}
