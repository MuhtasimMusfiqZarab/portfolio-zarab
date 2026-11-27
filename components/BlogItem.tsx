
import Link from 'next/link';
import moment from 'moment';
import type { Blog } from '@/types/app';

const BlogItem = ({blog}: {blog: Blog}) =>
  <div>
    <div className="post-preview clickable">
      <Link href={`/blogs/${blog.slug}`}>
        <h2 className="post-title">
          {blog.title}
        </h2>
        <h3 className="post-subtitle">
          {blog.subTitle}
        </h3>
      </Link>
      <p className="post-meta">Posted by
        <a href="#"> {blog.author.name} </a>
        - {moment(blog.createdAt).format('LLLL')}
        {/* {blog.createdAt} */}
        {/* {blog.createdAt.split('T')[0].split("-").join(":")} */}
      </p>
    </div>
  </div>

export default BlogItem;
