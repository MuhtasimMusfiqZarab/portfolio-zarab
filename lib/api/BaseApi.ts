
import axios from 'axios';

class BaseApi {
  protected config: import('axios').AxiosRequestConfig;
  protected apiUrl: string;

  constructor(accessToken?: string, subPath = '') {
    this.config = {};

    if (accessToken) {
      this.config.headers = {
        authorization: `Bearer ${accessToken}`
      }
    }

    const apiBaseUrl = process.env.PORTFOLIO_API_URL;
    if (!apiBaseUrl) {
      throw new Error('PORTFOLIO_API_URL must be configured');
    }
    this.apiUrl = apiBaseUrl + subPath;
  }

  getAll<Response = unknown>() {
    return axios.get<Response>(this.apiUrl)
  }

  update<Response = unknown>(id: string, data: unknown) {
    return axios.patch<Response>(`${this.apiUrl}/${id}`, data, this.config);
  }

  getByUser<Response = unknown>() {
    return axios.get<Response>(`${this.apiUrl}/me`, this.config);
  }

  getById<Response = unknown>(id: string) {
    return axios.get<Response>(`${this.apiUrl}/${id}`);
  }

  getBySlug<Response = unknown>(slug: string) {
    return axios.get<Response>(`${this.apiUrl}/s/${slug}`)
  }

  create<Response = unknown>(data: unknown) {
    return axios.post<Response>(this.apiUrl, data, this.config);
  }
}

export default BaseApi;
