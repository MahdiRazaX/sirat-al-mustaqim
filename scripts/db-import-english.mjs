import pg from 'pg';
import { migrateDatabase } from './db-migrate.mjs';
import { importTranslation, loadTranslation } from '../packages/db/clearquran.mjs';

async function run() {
  const connection = new URL(process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL);
  if (connection.hostname.endsWith('.neon.tech')) connection.searchParams.set('sslmode', 'verify-full');
  const source = await loadTranslation();
  const client = new pg.Client({ connectionString: connection.href, connectionTimeoutMillis: 15000 });
  try {
    await client.connect();
    await migrateDatabase(client);
    console.log(await importTranslation(client, source));
  } finally { await client.end(); }
}
run().catch(error => {
  console.error('English preview import failed:', error.code || 'source validation');
  process.exitCode = 1;
});
