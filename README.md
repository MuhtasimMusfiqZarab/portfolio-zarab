# portfolio-jerga-app
Next.js portfolio application

Requires Node.js 20.9 or newer.

## Setup

1. Install dependencies with `npm install`.
2. Create `.env.development.local` with the following values:

```dotenv
AUTH0_SECRET=<generate-with-openssl-rand-hex-32>
AUTH0_BASE_URL=http://localhost:3000
AUTH0_ISSUER_BASE_URL=https://YOUR_TENANT.us.auth0.com
AUTH0_CLIENT_ID=YOUR_AUTH0_CLIENT_ID
AUTH0_CLIENT_SECRET=YOUR_AUTH0_CLIENT_SECRET
AUTH0_AUDIENCE=https://YOUR_TENANT.us.auth0.com/api/v2/
AUTH0_NAMESPACE=YOUR_AUTH0_NAMESPACE
AUTH0_ADMIN_EMAIL=YOUR_VERIFIED_ADMIN_EMAIL
DATABASE_URL=postgresql://<db-user>:<db-password>@<host>:5432/<database>?sslmode=require
BASE_URL=http://localhost:3000
```

3. Replace `YOUR_TENANT` with your Auth0 tenant name. Keep `AUTH0_BASE_URL` as `http://localhost:3000` for local development; this is the app URL, not the Auth0 issuer. Configure Auth0 Allowed Callback URLs to include `http://localhost:3000/auth/callback` and Allowed Logout URLs to include `http://localhost:3000`.
4. Create a PostgreSQL database with a managed provider (or locally), set `DATABASE_URL` to its connection string, then run `npm run db:migrate` to create the tables and indexes. Keep the connection string private and do not commit it.
5. Run `npm run dev`.

The Next.js API routes under `pages/api/v1` are the serverless backend and store portfolios and blogs in PostgreSQL tables. Portfolio and blog write routes require an authenticated Auth0 admin. Add portfolio rows to the `portfolios` table to populate the site.

The email configured in `AUTH0_ADMIN_EMAIL` is granted the `admin` role only when Auth0 reports that email as verified. Restart the app after changing environment values.

## TypeScript

The application pages, components, API routes, and shared modules use TypeScript. Run `npm run typecheck` to validate them. Historical examples in `resources/` and directly served files in `public/` are excluded from compilation.
