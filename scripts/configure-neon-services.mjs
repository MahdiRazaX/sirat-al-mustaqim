/** Configure dedicated service logins; keep provider administration outside the app. */
import pg from 'pg';
import { randomBytes } from 'node:crypto';
import { mkdir, readFile, writeFile, chmod } from 'node:fs/promises';
import { migrateDatabase } from './db-migrate.mjs';

process.loadEnvFile('.env.neon.local');
const adminUrl = new URL(process.env.DATABASE_URL_UNPOOLED || '');
if (!adminUrl.hostname.endsWith('.neon.tech')) throw new Error('Expected the approved Neon administrator connection.');
adminUrl.searchParams.set('sslmode', 'verify-full');
const path = 'data/private/neon-service-secrets.json';
await mkdir('data/private', { recursive: true });
let secrets;
try { secrets = JSON.parse(await readFile(path, 'utf8')); }
catch (error) {
  if (error.code !== 'ENOENT') throw error;
  secrets = { apiPassword: randomBytes(32).toString('base64url'), authPassword: randomBytes(32).toString('base64url'), authSecret: randomBytes(48).toString('base64url') };
  await writeFile(path, JSON.stringify(secrets), { flag: 'wx', mode: 0o600 });
}
const client = new pg.Client({ connectionString: adminUrl.href, connectionTimeoutMillis: 15000 });
try {
  await client.connect();
  await client.query("DO $$ BEGIN IF NOT EXISTS(SELECT 1 FROM pg_roles WHERE rolname='sirat_owner') THEN CREATE ROLE sirat_owner NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS; END IF; END $$");
  await client.query((await client.query("SELECT format('GRANT sirat_owner TO %I WITH SET TRUE', current_user)")).rows[0].format);
  const applied = await migrateDatabase(client);
  console.log(applied.length ? `Applied ${applied.join(', ')}` : 'Editorial migrations are current.');
  for (const [name, password] of [['sirat_api', secrets.apiPassword], ['sirat_auth', secrets.authPassword]]) {
    const found = await client.query('SELECT 1 FROM pg_roles WHERE rolname=$1', [name]);
    if (!found.rowCount) await client.query((await client.query("SELECT format('CREATE ROLE %I NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS', $1::text)", [name])).rows[0].format);
    await client.query((await client.query("SELECT format('ALTER ROLE %I LOGIN PASSWORD %L', $1::text,$2::text)", [name, password])).rows[0].format);
  }
  // PostgreSQL 16+ requires an explicit SET membership for a non-superuser migrator.
  await client.query((await client.query("SELECT format('GRANT sirat_auth TO %I WITH SET TRUE', current_user)")).rows[0].format);
  await client.query('CREATE SCHEMA IF NOT EXISTS sirat_auth AUTHORIZATION sirat_auth');
  await client.query('REVOKE ALL ON SCHEMA sirat_auth FROM PUBLIC');
  await client.query('ALTER ROLE sirat_auth SET search_path TO sirat_auth,pg_catalog');
  const api = new URL(adminUrl); api.username = 'sirat_api'; api.password = secrets.apiPassword;
  const auth = new URL(adminUrl); auth.username = 'sirat_auth'; auth.password = secrets.authPassword;
  const env = `SIRAT_DATABASE_URL=${api.href}\nAUTH_DATABASE_URL=${auth.href}\nAUTH_DATABASE_SCHEMA=sirat_auth\nBETTER_AUTH_SECRET=${secrets.authSecret}\nBETTER_AUTH_URL=http://127.0.0.1:3002\nSIRAT_SOURCE_PREVIEW=1\n`;
  await writeFile('.env.cloud.local', env, { mode: 0o600 });
  await chmod('.env.cloud.local', 0o600);
  const limited = new pg.Client({ connectionString: api.href, connectionTimeoutMillis: 15000 });
  try {
    await limited.connect();
    const { rows: [role] } = await limited.query("SELECT rolsuper,rolcreatedb,rolcreaterole,rolbypassrls,pg_has_role(current_user,'sirat_owner','MEMBER') AS owns_core FROM pg_roles WHERE rolname=current_user");
    if (Object.values(role).some(Boolean)) throw new Error('API login has excessive privileges.');
  } finally { await limited.end(); }
  console.log('Dedicated Neon service roles configured and checked; private cloud environment saved. Local database settings preserved.');
} catch (error) {
  console.error(`Neon service setup failed (${error.code || error.name}). No connection details logged.`);
  process.exitCode = 1;
} finally { await client.end(); }
