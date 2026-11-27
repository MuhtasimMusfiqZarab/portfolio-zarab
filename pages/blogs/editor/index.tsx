
import BaseLayout from '@/components/layouts/BaseLayout';
import BasePage from '@/components/BasePage';
import withAuth from '@/hoc/withAuth';
import { Editor } from 'slate-simple-editor';
import { useCreateBlog } from 'actions/blogs';
import { toast } from 'react-toastify';
import { useRouter } from 'next/router';
import type { AuthPageProps, Blog } from '@/types/app';

const BlogEditor = ({user, loading}: AuthPageProps) => {
  const router = useRouter();
  const [createBlog, {data: createdBlog, error, loading: blogLoading}] = useCreateBlog();

  const saveBlog = async (data: Partial<Blog>) => {
    const createdBlog = await createBlog(data)
    router.push(`/blogs/editor/${createdBlog._id}`)
  }

  if (error) { toast.error(String(error)); }

  return (
    <BaseLayout user={user} loading={loading}>
      <BasePage>
        <Editor
          onSave={saveBlog}
          loading={blogLoading}
        />
      </BasePage>
    </BaseLayout>
  )
}

export default withAuth(BlogEditor)('admin');
