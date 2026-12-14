import { randomUUID } from 'node:crypto';
import { query } from '@/lib/postgres';
import type { AuthUser, Blog, BlogApiEntry, BlogDetailProps, Portfolio, PortfolioKind, ProjectStatus } from '@/types/app';

interface PortfolioRow {
  id: string;
  kind: PortfolioKind;
  title: string;
  company: string | null;
  company_website: string | null;
  location: string | null;
  description: string | null;
  start_date: Date | null;
  end_date: Date | null;
  tech_stack: string | null;
  github_url: string | null;
  demo_url: string | null;
  project_status: ProjectStatus | null;
}

interface BlogRow {
  id: string;
  slug: string;
  title: string;
  sub_title: string;
  content: unknown;
  status: Blog['status'];
  created_at: Date;
  author_id: string;
  author: AuthUser;
}

const idPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export class ApiError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

function assertId(id: string, item: string) {
  if (!idPattern.test(id)) throw new ApiError(404, `${item} not found`);
}

function serializePortfolio(row: PortfolioRow): Portfolio {
  return {
    _id: row.id,
    kind: row.kind,
    title: row.title,
    company: row.company ?? '',
    companyWebsite: row.company_website ?? '',
    location: row.location ?? '',
    description: row.description ?? '',
    startDate: row.start_date?.toISOString() ?? null,
    endDate: row.end_date?.toISOString() ?? null,
    techStack: row.tech_stack ?? '',
    githubUrl: row.github_url ?? '',
    demoUrl: row.demo_url ?? '',
    projectStatus: row.project_status ?? 'in-progress'
  };
}

function serializeBlog(row: BlogRow): Blog {
  return {
    _id: row.id,
    slug: row.slug,
    title: row.title,
    subTitle: row.sub_title,
    content: row.content,
    status: row.status,
    createdAt: row.created_at.toISOString(),
    author: row.author
  };
}

function parseDate(value: unknown, field: string): Date | null | undefined {
  if (value === undefined) return undefined;
  if (value === null || value === '') return null;
  const date = value instanceof Date ? value : typeof value === 'string' ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) throw new ApiError(400, `${field} must be a valid date`);
  return date;
}

function parsePortfolioKind(value: unknown, defaultKind: PortfolioKind = 'experience'): PortfolioKind {
  if (value === undefined) return defaultKind;
  if (value === 'experience' || value === 'project') return value;
  throw new ApiError(400, 'Portfolio kind must be experience or project');
}

function parseProjectStatus(value: unknown, defaultStatus: ProjectStatus | null = 'in-progress'): ProjectStatus | null {
  if (value === undefined) return defaultStatus;
  if (value === null || value === '') return null;
  if (value === 'in-progress' || value === 'completed' || value === 'paused') return value;
  throw new ApiError(400, 'Project status must be in-progress, completed, or paused');
}

function parseOptionalText(value: unknown, field: string): string | null {
  if (value === undefined || value === null) return null;
  if (typeof value !== 'string') throw new ApiError(400, `${field} must be text`);
  return value.trim() ? value : null;
}

function parseOptionalUrl(value: unknown, field: string): string | null {
  if (value === undefined || value === null || value === '') return null;
  if (typeof value !== 'string') throw new ApiError(400, `${field} must be a URL`);

  try {
    const url = new URL(value);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.toString();
  } catch {
    throw new ApiError(400, `${field} must be a valid HTTP or HTTPS URL`);
  }
  throw new ApiError(400, `${field} must be a valid HTTP or HTTPS URL`);
}

function createSlug(title: string, id: string) {
  const base = title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'blog';
  return `${base}-${id}`;
}

export async function listPortfolios(kind?: PortfolioKind): Promise<Portfolio[]> {
  const text = `SELECT id, kind, title, company, company_website, location, description,
                       start_date, end_date, tech_stack, github_url, demo_url, project_status
                FROM portfolios
                WHERE $1::text IS NULL OR kind = $1
                ORDER BY created_at DESC, id DESC`;

  for (let attempt = 0; ; attempt += 1) {
    try {
      const {rows} = await query<PortfolioRow>(text, [kind ?? null]);
      return rows.map(serializePortfolio);
    } catch (error) {
      if (attempt === 0 && error instanceof Error && error.message === 'Connection terminated unexpectedly') {
        continue;
      }
      throw error;
    }
  }
}

export async function getPortfolio(id: string): Promise<Portfolio> {
  assertId(id, 'Portfolio');
  const {rows} = await query<PortfolioRow>(
    `SELECT id, kind, title, company, company_website, location, description,
            start_date, end_date, tech_stack, github_url, demo_url, project_status
     FROM portfolios WHERE id = $1`,
    [id]
  );
  if (!rows[0]) throw new ApiError(404, 'Portfolio not found');
  return serializePortfolio(rows[0]);
}

export async function createPortfolio(input: unknown): Promise<Portfolio> {
  const data = input as Partial<Portfolio> | null;
  if (!data || typeof data !== 'object' || typeof data.title !== 'string' || !data.title.trim()) {
    throw new ApiError(400, 'A portfolio title is required');
  }
  const kind = parsePortfolioKind(data.kind);
  const startDate = parseDate(data.startDate, 'startDate') ?? null;
  const endDate = parseDate(data.endDate, 'endDate') ?? null;
  const isProject = kind === 'project';
  const company = isProject ? null : parseOptionalText(data.company, 'company');
  const companyWebsite = isProject ? null : parseOptionalText(data.companyWebsite, 'companyWebsite');
  const location = isProject ? null : parseOptionalText(data.location, 'location');
  const description = parseOptionalText(data.description, 'description');
  const techStack = parseOptionalText(data.techStack, 'techStack');
  const githubUrl = isProject ? parseOptionalUrl(data.githubUrl, 'githubUrl') : null;
  const demoUrl = isProject ? parseOptionalUrl(data.demoUrl, 'demoUrl') : null;
  const projectStatus = isProject ? parseProjectStatus(data.projectStatus) : null;
  const id = randomUUID();
  const {rows} = await query<PortfolioRow>(
    `INSERT INTO portfolios
       (id, kind, title, company, company_website, location, description,
        start_date, end_date, tech_stack, github_url, demo_url, project_status)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
     RETURNING id, kind, title, company, company_website, location, description,
               start_date, end_date, tech_stack, github_url, demo_url, project_status`,
    [
      id,
      kind,
      data.title.trim(),
      company,
      companyWebsite,
      location,
      description,
      startDate,
      endDate,
      techStack,
      githubUrl,
      demoUrl,
      projectStatus
    ]
  );
  return serializePortfolio(rows[0]);
}

export async function updatePortfolio(id: string, input: unknown): Promise<Portfolio> {
  assertId(id, 'Portfolio');
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new ApiError(400, 'Invalid portfolio data');
  }

  const body = input as Partial<Portfolio>;
  const updates: Array<{column: string; value: unknown}> = [];
  if (body.kind !== undefined) updates.push({column: 'kind', value: parsePortfolioKind(body.kind)});
  if (body.projectStatus !== undefined) {
    updates.push({column: 'project_status', value: parseProjectStatus(body.projectStatus)});
  }
  const textFields = [
    ['company', 'company'],
    ['companyWebsite', 'company_website'],
    ['location', 'location'],
    ['description', 'description'],
    ['techStack', 'tech_stack']
  ] as const;
  if (body.title !== undefined) {
    if (typeof body.title !== 'string' || !body.title.trim()) {
      throw new ApiError(400, 'A portfolio title is required');
    }
    updates.push({column: 'title', value: body.title.trim()});
  }
  for (const [field, column] of textFields) {
    if (body[field] !== undefined) {
      updates.push({column, value: parseOptionalText(body[field], field)});
    }
  }

  for (const [field, column] of [['githubUrl', 'github_url'], ['demoUrl', 'demo_url']] as const) {
    if (body[field] !== undefined) {
      updates.push({column, value: parseOptionalUrl(body[field], field)});
    }
  }

  for (const [field, column] of [['startDate', 'start_date'], ['endDate', 'end_date']] as const) {
    const value = parseDate(body[field], field);
    if (value !== undefined) updates.push({column, value});
  }
  if (updates.length === 0) throw new ApiError(400, 'No valid portfolio fields provided');

  const values: unknown[] = [id];
  const setClause = updates.map(({column, value}) => {
    values.push(value);
    return `${column} = $${values.length}`;
  }).join(', ');
  const {rows} = await query<PortfolioRow>(
    `UPDATE portfolios SET ${setClause}, updated_at = NOW()
     WHERE id = $1
     RETURNING id, kind, title, company, company_website, location, description,
               start_date, end_date, tech_stack, github_url, demo_url, project_status`,
    values
  );
  if (!rows[0]) throw new ApiError(404, 'Portfolio not found');
  return serializePortfolio(rows[0]);
}

export async function deletePortfolio(id: string): Promise<Portfolio> {
  assertId(id, 'Portfolio');
  const {rows} = await query<PortfolioRow>(
    `DELETE FROM portfolios WHERE id = $1
     RETURNING id, kind, title, company, company_website, location, description,
               start_date, end_date, tech_stack, github_url, demo_url, project_status`,
    [id]
  );
  if (!rows[0]) throw new ApiError(404, 'Portfolio not found');
  return serializePortfolio(rows[0]);
}

export async function listPublishedBlogs(): Promise<BlogApiEntry[]> {
  const {rows} = await query<BlogRow>(
    `SELECT id, slug, title, sub_title, content, status, created_at, author_id, author
     FROM blogs WHERE status = 'published'
     ORDER BY created_at DESC`
  );
  return rows.map(row => ({blog: serializeBlog(row), author: row.author}));
}

export async function getPublishedBlogBySlug(slug: string): Promise<BlogDetailProps> {
  const {rows} = await query<BlogRow>(
    `SELECT id, slug, title, sub_title, content, status, created_at, author_id, author
     FROM blogs WHERE slug = $1 AND status = 'published'`,
    [slug]
  );
  if (!rows[0]) throw new ApiError(404, 'Blog not found');
  return {blog: serializeBlog(rows[0]), author: rows[0].author};
}

export async function getBlog(id: string, includePrivate = false): Promise<Blog> {
  assertId(id, 'Blog');
  const {rows} = await query<BlogRow>(
    `SELECT id, slug, title, sub_title, content, status, created_at, author_id, author
     FROM blogs WHERE id = $1 AND ($2::boolean OR status = 'published')`,
    [id, includePrivate]
  );
  if (!rows[0]) throw new ApiError(404, 'Blog not found');
  return serializeBlog(rows[0]);
}

export async function listBlogsByAuthor(authorId: string): Promise<Blog[]> {
  const {rows} = await query<BlogRow>(
    `SELECT id, slug, title, sub_title, content, status, created_at, author_id, author
     FROM blogs WHERE author_id = $1 AND status <> 'deleted'
     ORDER BY created_at DESC`,
    [authorId]
  );
  return rows.map(serializeBlog);
}

export async function createBlog(input: unknown, author: AuthUser): Promise<Blog> {
  const body = input as Partial<Blog> | null;
  if (!body || typeof body !== 'object' || typeof body.title !== 'string' || !body.title.trim()) {
    throw new ApiError(400, 'A blog title is required');
  }
  if (typeof author.sub !== 'string') throw new ApiError(400, 'User identity is missing');

  const id = randomUUID();
  const authorData = {name: author.name, picture: author.picture, sub: author.sub};
  const {rows} = await query<BlogRow>(
    `INSERT INTO blogs (id, slug, title, sub_title, content, status, author_id, author)
     VALUES ($1, $2, $3, $4, $5::jsonb, 'draft', $6, $7::jsonb)
     RETURNING id, slug, title, sub_title, content, status, created_at, author_id, author`,
    [
      id,
      createSlug(body.title, id),
      body.title.trim(),
      typeof body.subTitle === 'string' ? body.subTitle : '',
      JSON.stringify(body.content ?? []),
      author.sub,
      JSON.stringify(authorData)
    ]
  );
  return serializeBlog(rows[0]);
}

export async function updateBlog(id: string, input: unknown): Promise<Blog> {
  assertId(id, 'Blog');
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new ApiError(400, 'Invalid blog data');
  }

  const body = input as Partial<Blog>;
  const updates: Array<{column: string; value: unknown; json?: boolean}> = [];
  if (typeof body.title === 'string') {
    if (!body.title.trim()) throw new ApiError(400, 'A blog title is required');
    updates.push({column: 'title', value: body.title.trim()});
    updates.push({column: 'slug', value: createSlug(body.title, id)});
  }
  if (typeof body.subTitle === 'string') updates.push({column: 'sub_title', value: body.subTitle});
  if (body.content !== undefined) updates.push({column: 'content', value: JSON.stringify(body.content), json: true});
  if (body.status === 'draft' || body.status === 'published' || body.status === 'deleted') {
    updates.push({column: 'status', value: body.status});
  }
  if (updates.length === 0) throw new ApiError(400, 'No valid blog fields provided');

  const values: unknown[] = [id];
  const setClause = updates.map(({column, value, json}) => {
    values.push(value);
    return `${column} = $${values.length}${json ? '::jsonb' : ''}`;
  }).join(', ');
  const {rows} = await query<BlogRow>(
    `UPDATE blogs SET ${setClause}, updated_at = NOW()
     WHERE id = $1
     RETURNING id, slug, title, sub_title, content, status, created_at, author_id, author`,
    values
  );
  if (!rows[0]) throw new ApiError(404, 'Blog not found');
  return serializeBlog(rows[0]);
}
