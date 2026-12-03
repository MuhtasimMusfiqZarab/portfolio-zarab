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

export type PortfolioKind = 'experience' | 'project';
export type ProjectStatus = 'in-progress' | 'completed' | 'paused';

export interface Portfolio {
  _id: string;
  kind: PortfolioKind;
  title: string;
  company: string;
  companyWebsite: string;
  location: string;
  description: string;
  startDate: string | Date | null;
  endDate: string | Date | null;
  techStack: string;
  githubUrl: string;
  demoUrl: string;
  projectStatus: ProjectStatus;
}

export interface PortfolioFormValues {
  kind: PortfolioKind;
  title: string;
  company: string;
  companyWebsite: string;
  location: string;
  description: string;
  startDate: Date | null;
  endDate: Date | null;
  techStack: string;
  githubUrl: string;
  demoUrl: string;
  projectStatus: ProjectStatus;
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
