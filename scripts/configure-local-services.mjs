import pg from 'pg';
import { randomBytes } from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';

process.loadEnvFile('.env.database.local');
const file = 'data/private/service-secrets.json';
let secrets;
try { secrets = JSON.parse(await readFile(file, 'utf8')); }
catch { secrets = { apiPassword: randomBytes(32).toString('base64url'), authPassword: randomBytes(32).toString('base64url'), authSecret: randomBytes(48).toString('base64url') }; await mkdir('data/private', { recursive: true }); await writeFile(file, JSON.stringify(secrets), { mode: 0o600 }); }
const admin = new pg.Client({ connectionString: process.env.DATABASE_URL });
await admin.connect();
try {
  for (const [name, password] of [['sirat_api', secrets.apiPassword], ['sirat_auth', secrets.authPassword]]) {
    const existing = await admin.query('SELECT 1 FROM pg_roles WHERE rolname=$1', [name]);
    if (!existing.rowCount) await admin.query((await admin.query('SELECT format(\'CREATE ROLE %I NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS\', $1::text) AS sql', [name])).rows[0].sql);
    await admin.query((await admin.query('SELECT format(\'ALTER ROLE %I LOGIN PASSWORD %L\', $1::text,$2::text) AS sql', [name, password])).rows[0].sql);
  }
  await admin.query('CREATE SCHEMA IF NOT EXISTS sirat_auth AUTHORIZATION sirat_auth');
  await admin.query('REVOKE ALL ON SCHEMA sirat_auth FROM PUBLIC');
  await admin.query('ALTER ROLE sirat_auth SET search_path TO sirat_auth,pg_catalog');
  const base = new URL(process.env.DATABASE_URL);
  const api = new URL(base); api.username = 'sirat_api'; api.password = secrets.apiPassword;
  const auth = new URL(base); auth.username = 'sirat_auth'; auth.password = secrets.authPassword;
  const env = `SIRAT_DATABASE_URL=${api.href}\nAUTH_DATABASE_URL=${auth.href}\nAUTH_DATABASE_SCHEMA=sirat_auth\nBETTER_AUTH_SECRET=${secrets.authSecret}\nBETTER_AUTH_URL=http://127.0.0.1:3001\n`;
  await writeFile('.env.local', env, { mode: 0o600 });
  await writeFile('apps/web/.env.local', env, { mode: 0o600 });
  console.log('Dedicated local auth/API roles configured. Private app environment files written; no admin credential exposed to the app.');
} finally { await admin.end(); }
