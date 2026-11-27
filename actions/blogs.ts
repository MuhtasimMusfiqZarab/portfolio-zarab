
import axios from 'axios';
import { useApiHandler, fetcher } from 'actions';
import useSWR from 'swr';
import type { Blog } from '@/types/app';

const createBlog = (data: Partial<Blog>) => axios.post<Blog>('/api/v1/blogs', data);
const updateBlog = (id: string, data: Partial<Blog>) => axios.patch<Blog>(`/api/v1/blogs/${id}`, data);

export const useCreateBlog = () => useApiHandler(createBlog);
export const useUpdateBlog = () => useApiHandler(updateBlog);

export const useGetBlog = (id?: string | string[]) => {
  const { data, error, ...rest} = useSWR<Blog>(id ? `/api/v1/blogs/${id}` : null, fetcher);
  return { data, error, loading: !data && !error, ...rest};
}

export const useGetUserBlogs = () => {
  const { data, error, ...rest} = useSWR<Blog[]>(`/api/v1/blogs/me`, fetcher);
  return { data, error, loading: !data && !error, ...rest};
}
