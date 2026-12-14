# portfolio-jerga-app
Next.js portfolio application

Requires Node.js 20.9 or newer.

## Setup

1. Install dependencies with `npm install`.
2. Create `.env.development.local` with the following values:

```dotenv
AUTH0_SECRET=<generate-with-openssl-rand-hex-32>
APP_BASE_URL=http://localhost:3000
AUTH0_DOMAIN=YOUR_TENANT.us.auth0.com
AUTH0_CLIENT_ID=YOUR_AUTH0_CLIENT_ID
AUTH0_CLIENT_SECRET=YOUR_AUTH0_CLIENT_SECRET
AUTH0_AUDIENCE=https://YOUR_TENANT.us.auth0.com/api/v2/
AUTH0_ADMIN_EMAIL=YOUR_VERIFIED_ADMIN_EMAIL
NILEDB_URL=postgresql://<db-user>:<db-password>@<host>:5432/<database>?sslmode=require
BASE_URL=http://localhost:3000
```

3. Replace `YOUR_TENANT` with your Auth0 tenant name. `APP_BASE_URL` is the app URL, while `AUTH0_DOMAIN` is the Auth0 tenant hostname without a scheme. Configure Auth0 Allowed Callback URLs to include `http://localhost:3000/auth/callback` and Allowed Logout URLs to include `http://localhost:3000`.
4. On Vercel, set the Production `APP_BASE_URL` and `BASE_URL` to `https://portfolio-zarab.vercel.app`. Configure the Auth0 application's Allowed Callback URLs to include exactly `https://portfolio-zarab.vercel.app/auth/callback`, then redeploy after changing environment variables.
5. Create a PostgreSQL database with a managed provider (or locally), set `NILEDB_URL` to its connection string, then run `npm run db:migrate` to create or update the tables and indexes. Keep the connection string private and do not commit it.
6. Run `npm run dev`.

The Next.js API routes under `pages/api/v1` are the serverless backend and store portfolios and blogs in PostgreSQL tables. Portfolio and blog write routes require an authenticated Auth0 admin. Manage work history and personal projects through the portfolio editor; existing portfolio rows are treated as work experience. Entry title and type are required; other fields may be left blank. Work experience and project entries can include a comma-separated technology stack; project entries can also include a status, GitHub repository URL, and live demo URL. The site displays them separately at `/experience` and `/projects`.

The email configured in `AUTH0_ADMIN_EMAIL` is granted the `admin` role only when Auth0 reports that email as verified. Restart the app after changing environment values.

## TypeScript

The application pages, components, API routes, and shared modules use TypeScript. Run `npm run typecheck` to validate them. Historical examples in `resources/` and directly served files in `public/` are excluded from compilation.
