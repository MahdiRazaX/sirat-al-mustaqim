/** Send only the restricted database login to the existing protected preview. */
import { spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';

const project = JSON.parse(await readFile('.vercel/project.json', 'utf8'));
if (project.projectId !== 'prj_TD1z11kVWEwmtQ7wcf7MC4ftestX' || project.orgId !== 'team_Nh8hN83q3yzGcGWZi07ki4jI') throw new Error('Unexpected Vercel project.');
process.loadEnvFile('.env.cloud.local');
const url = new URL(process.env.SIRAT_DATABASE_URL || '');
if (url.username !== 'sirat_api' || !url.hostname.endsWith('.neon.tech') || url.searchParams.get('sslmode') !== 'verify-full') throw new Error('Expected restricted Neon API credentials.');
const scope = ['--scope', 'mahdi-7611s-projects'];
function command(args, input) {
  const result = spawnSync('vercel', [...args, ...scope], { input, encoding: 'utf8', maxBuffer: 1024 * 1024, timeout: 60000 });
  if (result.status !== 0) throw new Error(`Vercel ${args.slice(0, 3).join(' ')} failed. No credential output logged.`);
  return result.stdout;
}
// API stdin avoids placing secrets in process arguments. CLI env add currently
// asks a Preview branch question despite --yes when its value arrives on stdin.
for (const variable of [
  { key: 'SIRAT_DATABASE_URL', value: url.href, type: 'encrypted', target: ['preview', 'development'] },
  { key: 'SIRAT_SOURCE_PREVIEW', value: '1', type: 'encrypted', target: ['preview', 'development'] },
]) {
  const configured = JSON.parse(command(['api', `/v10/projects/${project.projectId}/env?upsert=true`, '--method', 'POST', '--input', '-'], `${JSON.stringify(variable)}\n`));
  if (configured.failed?.length) throw new Error('Restricted preview environment configuration was rejected.');
}
// The integration initially injects provider administration aliases and optional
// AI/S3 credentials. The web runtime only needs the restricted login above.
// Retain Development provider credentials for administrator-owned CLI operations.
const remove = new Set(['DATABASE_URL', 'DATABASE_URL_UNPOOLED', 'POSTGRES_URL', 'POSTGRES_URL_NON_POOLING', 'POSTGRES_PRISMA_URL', 'POSTGRES_URL_NO_SSL', 'POSTGRES_PASSWORD', 'PGPASSWORD', 'NEON_AI_GATEWAY_TOKEN', 'AWS_ACCESS_KEY_ID', 'AWS_SECRET_ACCESS_KEY']);
const listed = JSON.parse(command(['env', 'ls', 'preview', '--format', 'json']));
for (const item of listed.envs) if (remove.has(item.key)) command(['env', 'rm', item.key, 'preview', '--yes']);
const after = JSON.parse(command(['env', 'ls', 'preview', '--format', 'json']));
if (after.envs.some(item => remove.has(item.key))) throw new Error('An administrative alias remains in the preview environment.');
console.log('Restricted database and source reader configured for Development and Preview. Provider admin/optional service secrets excluded from Preview. Production untouched.');
