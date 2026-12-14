import pg from 'pg';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadTanzilAcquisition, importTanzilSource } from '../packages/db/tanzil-import.mjs';
import { migrateDatabase } from './db-migrate.mjs';

async function main() {
  if (!process.env.DATABASE_URL) throw new Error('An administrative DATABASE_URL environment value is required.');
  const args = process.argv.slice(2);
  if (args.length !== 0 && (args.length !== 2 || args[0] !== '--manifest')) throw new Error('Usage: node scripts/db-import-quran.mjs [--manifest path]');
  const manifestPath = args[1] || resolve(fileURLToPath(new URL('../', import.meta.url)), 'data/quarantine/tanzil-uthmani-v1.1/acquisition-manifest.json');
  const acquisition = await loadTanzilAcquisition(manifestPath);
  const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
  try {
    await client.connect();
    await migrateDatabase(client);
    const result = await importTanzilSource(client, acquisition);
    console.log(JSON.stringify(result));
  } finally { await client.end(); }
}
main().catch(error => {
  // No connection details, source text, private fields or stack traces are printed.
  const code = error && typeof error === 'object' && 'code' in error ? String(error.code) : 'IMPORT_VALIDATION_FAILED';
  console.error(`Source-preview import failed (${code}). No canonical or scholarly knowledge was activated.`);
  process.exitCode = 1;
});
