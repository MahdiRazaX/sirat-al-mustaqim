import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { edition, loadTranslation, readTranslation } from '../packages/db/clearquran.mjs';

const parent = fileURLToPath(new URL('../data/quarantine/', import.meta.url));
const target = join(parent, 'clearquran-itani-allah');
async function acquire() {
  try { await loadTranslation(); return 'Verified existing acquisition.'; }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  await mkdir(parent, { recursive: true });
  const staging = await mkdtemp(join(parent, '.clearquran-'));
  try {
    const inventory = {};
    for (const [name, url, expected] of [
      ['source.zip', edition.downloadUrl, [edition.zipSha256]],
      ['download.html', 'https://clearquran.com/download/', edition.termsHashes],
    ]) {
      const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (!response.ok) throw new Error(`Publisher returned HTTP ${response.status} for ${name}.`);
      const bytes = Buffer.from(await response.arrayBuffer());
      const sha256 = createHash('sha256').update(bytes).digest('hex');
      if (!expected.includes(sha256)) throw new Error(`The publisher’s ${name} has changed. Review this edition before importing.`);
      await writeFile(join(staging, name), bytes);
      inventory[name] = { url, bytes: bytes.length, sha256, retrievedAt: new Date().toISOString() };
    }
    const filename = 'clearquran-allah-edition.txt';
    const { stdout: raw } = await promisify(execFile)('unzip', ['-p', join(staging, 'source.zip'), filename], { encoding: 'buffer', maxBuffer: 2_000_000 });
    readTranslation(raw, await readFile(join(staging, 'download.html')));
    await writeFile(join(staging, filename), raw);
    await writeFile(join(staging, 'retrieval.json'), JSON.stringify(inventory, null, 2));
    await rename(staging, target);
    return 'Verified and saved the publisher’s English edition and license evidence.';
  } finally { await rm(staging, { recursive: true, force: true }); }
}
acquire().then(console.log).catch(error => { console.error(error.message); process.exitCode = 1; });
