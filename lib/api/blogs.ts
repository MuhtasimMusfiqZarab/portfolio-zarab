
import BaseApi from './BaseApi';

class BlogApi extends BaseApi {

  constructor(accessToken?: string) {
    super(accessToken, '/blogs');
  }
}

export default BlogApi;
