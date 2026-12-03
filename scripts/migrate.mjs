import nextEnv from '@next/env';
import pg from 'pg';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const {loadEnvConfig} = nextEnv;
loadEnvConfig(process.cwd(), true);

const connectionString = process.env.NILEDB_URL;
if (!connectionString) {
  throw new Error('NILEDB_URL must be configured before running migrations');
}

let databaseUrl;
try {
  databaseUrl = new URL(connectionString);
} catch {
  throw new Error(
    'NILEDB_URL is not a valid URL. Copy the full PostgreSQL connection string from your provider; expected format: postgresql://USER:PASSWORD@HOST:5432/DATABASE'
  );
}

if (!['postgres:', 'postgresql:'].includes(databaseUrl.protocol) || !databaseUrl.hostname || databaseUrl.pathname.length < 2) {
  throw new Error(
    'NILEDB_URL must be a PostgreSQL connection URL with a hostname and database name; expected format: postgresql://USER:PASSWORD@HOST:5432/DATABASE'
  );
}

const databaseName = decodeURIComponent(databaseUrl.pathname.slice(1));
const getErrorCode = error =>
  typeof error === 'object' && error !== null && 'code' in error
    ? error.code
    : undefined;

async function connectToTargetDatabase() {
  let targetPool = new pg.Pool({connectionString, max: 1});
  try {
    await targetPool.query('SELECT 1');
    return targetPool;
  } catch (error) {
    await targetPool.end();
    if (getErrorCode(error) !== '3D000') throw error;
  }

  const maintenanceUrl = new URL(connectionString);
  maintenanceUrl.pathname = '/postgres';
  const adminPool = new pg.Pool({connectionString: maintenanceUrl.toString(), max: 1});
  try {
    const escapedDatabaseName = databaseName.replaceAll('"', '""');
    await adminPool.query(`CREATE DATABASE "${escapedDatabaseName}"`);
    console.log(`Created missing PostgreSQL database "${databaseName}".`);
  } catch (error) {
    if (getErrorCode(error) !== '42P04') {
      if (getErrorCode(error) === '42501') {
        throw new Error(
          `The PostgreSQL account cannot create databases. Create "${databaseName}" in your provider dashboard, then rerun npm run db:migrate.`
        );
      }
      throw error;
    }
  } finally {
    await adminPool.end();
  }

  targetPool = new pg.Pool({connectionString, max: 1});
  await targetPool.query('SELECT 1');
  return targetPool;
}

let pool;

try {
  pool = await connectToTargetDatabase();
  for (const migrationFile of [
    'db/migrations/001_initial_schema.sql',
    'db/migrations/002_portfolio_kinds.sql',
    'db/migrations/003_nullable_portfolio_fields.sql'
  ]) {
    const migration = await readFile(resolve(process.cwd(), migrationFile), 'utf8');
    await pool.query(migration);
  }
  console.log('PostgreSQL schema migration completed.');
} catch (error) {
  console.error('PostgreSQL schema migration failed:', error);
  process.exitCode = 1;
} finally {
  if (pool) await pool.end();
}
