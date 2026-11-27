import { Pool } from 'pg';
import type { QueryResultRow } from 'pg';

const globalForPostgres = globalThis as typeof globalThis & {
  postgresPool?: Pool;
};

export function getPostgresPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL must be configured');
  }

  if (!globalForPostgres.postgresPool) {
    globalForPostgres.postgresPool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 5_000,
      connectionTimeoutMillis: 10_000,
      allowExitOnIdle: true
    });
  }

  return globalForPostgres.postgresPool;
}

export async function query<Row extends QueryResultRow>(
  text: string,
  values: unknown[] = []
) {
  return getPostgresPool().query<Row>(text, values);
}
