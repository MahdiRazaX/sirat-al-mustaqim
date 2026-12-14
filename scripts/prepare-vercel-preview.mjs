/** Assemble a source-only preview; never upload the workspace or research data. */
import { readdir, readFile, writeFile, mkdir, mkdtemp, copyFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';

const destination = await mkdtemp(join(tmpdir(), 'sirat-vercel-reader-'));
const files = [];
async function copy(path) {
  const bytes = await readFile(path);
  await mkdir(dirname(join(destination, path)), { recursive: true });
  await copyFile(path, join(destination, path));
  files.push({ path, bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') });
}
async function walk(path) {
  for (const item of await readdir(path, { withFileTypes: true })) {
    if (['node_modules', '.next', 'out', '.vercel', 'data', 'AGENTS.md'].includes(item.name) || item.name.startsWith('.env') || item.name.endsWith('.tsbuildinfo')) continue;
    const next = join(path, item.name);
    if (['apps/web/components/account.tsx', 'apps/web/components/editorial.tsx', 'apps/web/components/workspace.tsx',
         'apps/web/components/modules.tsx', 'apps/web/lib/auth.ts', 'apps/web/lib/auth-client.ts'].includes(next)) continue;
    if (item.isSymbolicLink()) throw new Error('Preview sources must not contain symlinks.');
    if (item.isDirectory()) await walk(next);
    else if (item.isFile()) await copy(next);
  }
}
for (const path of ['package.json', 'package-lock.json', 'packages/domain/src/index.ts']) await copy(path);
await walk('apps/web');
const project = JSON.parse(await readFile('.vercel/project.json', 'utf8'));
await mkdir(join(destination, '.vercel'), { recursive: true });
await writeFile(join(destination, '.vercel/project.json'), JSON.stringify({ projectId: project.projectId, orgId: project.orgId, projectName: project.projectName }));
await mkdir('outputs', { recursive: true });
await writeFile('outputs/VERCEL-READER-SOURCE.json', JSON.stringify({ destination, sourceOnly: true, rawSourceBundled: false, files }, null, 2));
console.log(JSON.stringify({ destination, files: files.length, rawSourceBundled: false }));
