import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const lock = JSON.parse(await readFile('package-lock.json', 'utf8'));
const items = [];
for (const [path, entry] of Object.entries(lock.packages)) {
  if (!path.includes('node_modules/') || entry.link) continue;
  let metadata = {};
  try { metadata = JSON.parse(await readFile(resolve(path, 'package.json'), 'utf8')); } catch { /* Optional packages for other platforms are not installed locally. */ }
  items.push({ name: metadata.name || path.split('node_modules/').at(-1), version: entry.version, scope: path, development: Boolean(entry.dev), optional: Boolean(entry.optional), license: entry.license || metadata.license || 'See upstream package notices', artifact: entry.resolved || null, integrity: entry.integrity || null, repository: typeof metadata.repository === 'string' ? metadata.repository : metadata.repository?.url || null, notices: 'Retained inside the installed upstream package; no dependency source is vendored.' });
}
items.sort((a, b) => a.name.localeCompare(b.name) || a.version.localeCompare(b.version));
await writeFile('docs/DEPENDENCY-INVENTORY.json', JSON.stringify({ generatedFrom: 'package-lock.json', lockfileVersion: lock.lockfileVersion, packages: items }, null, 2) + '\n');
console.log(`Recorded ${items.length} pinned dependency artifacts and integrity/license metadata.`);
