export interface AuthUser {
  name?: string;
  email?: string;
  email_verified?: boolean;
  picture?: string;
  [claim: string]: unknown;
}

export interface Blog {
  _id: string;
  slug: string;
  title: string;
  subTitle: string;
  content: unknown;
  status: 'draft' | 'published' | 'deleted';
  createdAt: string;
  author: AuthUser;
}

export interface Portfolio {
  _id: string;
  title: string;
  company: string;
  companyWebsite: string;
  location: string;
  jobTitle: string;
  description: string;
  startDate: string | Date | null;
  endDate: string | Date | null;
}

export interface PortfolioFormValues {
  title: string;
  company: string;
  companyWebsite: string;
  location: string;
  jobTitle: string;
  description: string;
  startDate: Date | null;
  endDate: Date | null;
}

export interface AuthPageProps {
  user?: AuthUser;
  loading?: boolean;
}

export interface BlogApiEntry {
  blog: Blog;
  author: AuthUser;
}

export interface BlogDetailProps {
  blog: Blog;
  author: AuthUser;
}
