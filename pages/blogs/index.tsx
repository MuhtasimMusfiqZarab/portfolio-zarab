
import BaseLayout from '@/components/layouts/BaseLayout';
import BasePage from '@/components/BasePage';
import { useGetUser } from '@/actions/user';
import Masthead from 'components/shared/Masthead';
import { Row, Col } from 'reactstrap';
import BlogItem from 'components/BlogItem';
import BlogApi from 'lib/api/blogs';
import type { GetStaticProps } from 'next';
import type { Blog, BlogApiEntry } from '@/types/app';

const Blogs = ({blogs}: {blogs: Blog[]}) => {
  const { data, loading } = useGetUser();
  return (
    <BaseLayout
      navClass="transparent" className="blog-listing-page"
      user={data} loading={loading}>
      <Masthead imagePath="/images/home-bg.jpg">
        <h1>Fresh Blogs</h1>
        <span className="subheading">Programming, travelling...</span>
      </Masthead>
      <BasePage
        title="Newest Blogs - Filip Jerga"
        className="blog-body">
        <Row>
          {
            blogs.map(blog =>
              <Col key={blog._id} md="10" lg="8" className="mx-auto">
                <BlogItem blog={blog}/>
                <hr></hr>
              </Col>
            )
          }
        </Row>
      </BasePage>
    </BaseLayout>
  )
}

export const getStaticProps: GetStaticProps<{blogs: Blog[]}> = async () => {
  const { data } = await new BlogApi().getAll<BlogApiEntry[]>();
  const blogs = data.map((item: BlogApiEntry) => ({...item.blog, author: item.author}))
  return {
    props: { blogs },
    revalidate: 60
  };
}

export default Blogs;
