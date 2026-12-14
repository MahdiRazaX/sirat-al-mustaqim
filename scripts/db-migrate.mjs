import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import pg from 'pg';

export async function migrateDatabase(client) {
  await client.query('SELECT pg_advisory_lock(1936289556)');
  try {
    await client.query('CREATE SCHEMA IF NOT EXISTS sirat_meta');
    await client.query('REVOKE ALL ON SCHEMA sirat_meta FROM PUBLIC');
    await client.query('CREATE TABLE IF NOT EXISTS sirat_meta.migrations (version text PRIMARY KEY, sha256 text NOT NULL, applied_at timestamptz NOT NULL DEFAULT clock_timestamp())');
    const directory = new URL('../packages/db/migrations/', import.meta.url);
    const names = (await readdir(directory)).filter(name => /^\d+_[a-z_]+\.sql$/.test(name)).sort();
    const applied = [];
    for (const name of names) {
      const sql = await readFile(new URL(name, directory), 'utf8');
      const sha256 = createHash('sha256').update(sql).digest('hex');
      const existing = await client.query('SELECT sha256 FROM sirat_meta.migrations WHERE version=$1', [name]);
      if (existing.rows.length) {
        if (existing.rows[0].sha256 !== sha256) throw new Error(`Applied migration checksum differs: ${name}`);
        continue;
      }
      await client.query('BEGIN');
      try {
        await client.query(sql);
        await client.query('INSERT INTO sirat_meta.migrations(version,sha256) VALUES($1,$2)', [name, sha256]);
        await client.query('COMMIT');
        applied.push(name);
      } catch (error) {
        await client.query('ROLLBACK');
        throw error;
      }
    }
    return applied;
  } finally { await client.query('SELECT pg_advisory_unlock(1936289556)'); }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!process.env.DATABASE_URL) { console.error('DATABASE_URL is required for an administrator-owned migration connection.'); process.exitCode = 1; }
  else {
    const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
    try { await client.connect(); const applied = await migrateDatabase(client); console.log(applied.length ? `Applied ${applied.join(', ')}` : 'Database migrations are current.'); }
    catch (error) { console.error(`Migration failed (${error.code || error.name}): ${error.message}`); process.exitCode = 1; }
    finally { await client.end(); }
  }
}
