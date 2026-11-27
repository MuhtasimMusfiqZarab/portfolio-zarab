
import BaseLayout from '@/components/layouts/BaseLayout';
import BasePage from '@/components/BasePage';
import withAuth from '@/hoc/withAuth';
import { Editor } from 'slate-simple-editor';
import { toast } from 'react-toastify';
import { useGetBlog, useUpdateBlog } from 'actions/blogs';
import { useRouter } from 'next/router';
import type { AuthPageProps, Blog } from '@/types/app';

const BlogUpdateEditor = ({user, loading}: AuthPageProps) => {
  const router = useRouter();
  const { data } = useGetBlog(router.query.id);
  const [updateBlog, {error, loading: isBlogSaving}] = useUpdateBlog();

  const _updateBlog = async (data: Partial<Blog>) => {
    const id = Array.isArray(router.query.id) ? router.query.id[0] : router.query.id;
    if (!id) return;
    await updateBlog(id, data);
    toast.success('Blog updated!')
  }

  if (error) {
    toast.error(String(error))
  }

  return (
    <BaseLayout user={user} loading={loading}>
      <BasePage>
        { Boolean(data?.content) &&
          <Editor
            header="Update Your Blog..."
            initialContent={data?.content}
            onSave={_updateBlog}
            loading={isBlogSaving}
          />
        }
      </BasePage>
    </BaseLayout>
  )
}

export default withAuth(BlogUpdateEditor)('admin');
