
import BaseLayout from '@/components/layouts/BaseLayout';
import BasePage from '@/components/BasePage';
import { Row, Col } from 'reactstrap';
import { useGetUser } from '@/actions/user';
import { SlateView } from 'slate-simple-editor';
import Avatar from 'components/shared/Avatar';

import BlogApi from 'lib/api/blogs';
import type { GetStaticPaths, GetStaticProps } from 'next';
import type { AuthUser, Blog, BlogApiEntry, BlogDetailProps } from '@/types/app';

const BlogDetail = ({blog, author}: BlogDetailProps) => {
  const { data, loading } = useGetUser();
  return (
    <BaseLayout user={data} loading={loading}>
      <BasePage
        title={`${blog.title} - Filip Jerga`}
        metaDescription={blog.subTitle}
        className="slate-container">
        <Row>
          <Col md={{size: 8, offset: 2}}>
            <Avatar
              title={author.name}
              image={author.picture}
              date={blog.createdAt}
            />
            <hr/>
            <SlateView initialContent={blog.content}/>
          </Col>
        </Row>
      </BasePage>
    </BaseLayout>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const { data } = await new BlogApi().getAll<BlogApiEntry[]>();
  const paths = data.map(({blog}) => ({params: { slug: blog.slug}}));
  return { paths, fallback: false};
};

export const getStaticProps: GetStaticProps<BlogDetailProps, {slug: string}> = async ({params}) => {
  if (!params) return {notFound: true};
  const { data: {blog, author}} = await new BlogApi().getBySlug<BlogDetailProps>(params.slug);
  return {props: {blog, author}, revalidate: 1}
};



export default BlogDetail;
