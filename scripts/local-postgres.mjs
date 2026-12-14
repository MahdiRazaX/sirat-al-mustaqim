import EmbeddedPostgres from 'embedded-postgres';
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
import { resolve } from 'node:path';

const dir = resolve('data/private/postgres');
await mkdir(dir, { recursive: true });
const credentialsFile = resolve('.env.database.local');
let password;
try { password = JSON.parse(await readFile(resolve('data/private/postgres-access.json'), 'utf8')).password; }
catch { password = randomBytes(32).toString('base64url'); await writeFile(resolve('data/private/postgres-access.json'), JSON.stringify({ password }), { mode: 0o600 }); }
const port = 55439;
const cluster = new EmbeddedPostgres({ databaseDir: dir, user: 'sirat_local_admin', password, port, authMethod: 'scram-sha-256', persistent: true, postgresFlags: ['-h', '127.0.0.1'], onLog: () => {}, onError: message => { if (String(message).toLowerCase().includes('fatal')) process.stderr.write('PostgreSQL startup reported an error.\n'); } });
try { await access(resolve(dir, 'PG_VERSION')); } catch { await cluster.initialise(); }
await cluster.start();
const client = cluster.getPgClient();
await client.connect();
const exists = await client.query('SELECT 1 FROM pg_database WHERE datname=$1', ['sirat_dev']);
await client.end();
if (!exists.rowCount) await cluster.createDatabase('sirat_dev');
const url = `postgresql://sirat_local_admin:${encodeURIComponent(password)}@127.0.0.1:${port}/sirat_dev`;
await writeFile(credentialsFile, `DATABASE_URL=${url}\nDATABASE_URL_TEST=${url}\n`, { mode: 0o600 });
console.log('Local PostgreSQL is ready on 127.0.0.1:55439. Credentials are in ignored .env.database.local.');
let stopping = false;
async function stop() { if (stopping) return; stopping = true; await cluster.stop(); process.exit(0); }
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, stop);
await new Promise(() => {});
