/** Staging validation only. Never activates, edits, downloads or publishes a corpus. */
import { createHash } from 'node:crypto';
import { DomainError, assertOnlyKeys, requireString } from '../../domain/src/index';

export interface ImportManifest {
  datasetId: string;
  upstreamUrl: string;
  upstreamVersion: string;
  adapterVersion: string;
  sha256: string;
  encoding: 'UTF-8';
  rights: { clearanceId: string; status: 'permitted'; intendedUses: readonly string[] };
  expectedCounts: { records: number; tokens: number };
  canonicalConvention: { reading: string; script: string; numbering: string; basmalaPolicy: string; tokenization: string };
}
export interface StagedRecord { id: string; originalText: string; tokenIds: readonly string[]; }
export function parseImportManifest(input: unknown): ImportManifest {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new DomainError('INVALID_INPUT', 'An import manifest is required.');
  const data = input as Record<string, unknown>;
  assertOnlyKeys(data, ['datasetId', 'upstreamUrl', 'upstreamVersion', 'adapterVersion', 'sha256', 'encoding', 'rights', 'expectedCounts', 'canonicalConvention']);
  for (const field of ['datasetId', 'upstreamUrl', 'upstreamVersion', 'adapterVersion']) requireString(data[field], field, 1000);
  let url: URL;
  try { url = new URL(data.upstreamUrl as string); } catch { throw new DomainError('INVALID_INPUT', 'A valid source URL is required.'); }
  if (url.protocol !== 'https:' || url.username || url.password) throw new DomainError('INVALID_INPUT', 'Source URL must use HTTPS without credentials.');
  if (typeof data.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(data.sha256) || data.encoding !== 'UTF-8') throw new DomainError('INVALID_INPUT', 'A SHA-256 digest and UTF-8 encoding are required.');
  const rights = data.rights as Record<string, unknown> | null;
  if (!rights || typeof rights !== 'object' || rights.status !== 'permitted') throw new DomainError('RIGHTS_BLOCKED', 'Source redistribution rights must be explicitly permitted before staging.');
  assertOnlyKeys(rights, ['clearanceId', 'status', 'intendedUses']);
  requireString(rights.clearanceId, 'rights.clearanceId', 100);
  if (!Array.isArray(rights.intendedUses) || !rights.intendedUses.includes('canonical_display') || rights.intendedUses.some(use => typeof use !== 'string')) throw new DomainError('RIGHTS_BLOCKED', 'Canonical-display permission is required.');
  const counts = data.expectedCounts as Record<string, unknown> | null;
  if (!counts || typeof counts !== 'object') throw new DomainError('INVALID_INPUT', 'Expected counts are required.');
  assertOnlyKeys(counts, ['records', 'tokens']);
  for (const field of ['records', 'tokens']) if (!Number.isSafeInteger(counts[field]) || Number(counts[field]) < 1) throw new DomainError('INVALID_INPUT', 'Expected counts must be positive integers.');
  const convention = data.canonicalConvention as Record<string, unknown> | null;
  if (!convention || typeof convention !== 'object') throw new DomainError('INVALID_INPUT', 'Canonical convention is required.');
  assertOnlyKeys(convention, ['reading', 'script', 'numbering', 'basmalaPolicy', 'tokenization']);
  for (const field of ['reading', 'script', 'numbering', 'basmalaPolicy', 'tokenization']) requireString(convention[field], field, 1000);
  return structuredClone(data) as unknown as ImportManifest;
}
export function validateImportArtifact(input: unknown, bytes: Uint8Array, records: readonly StagedRecord[]) {
  const manifest = parseImportManifest(input);
  const actualHash = createHash('sha256').update(bytes).digest('hex');
  if (actualHash !== manifest.sha256) throw new DomainError('INVALID_INPUT', 'Artifact checksum mismatch. No import was activated.');
  try { new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch { throw new DomainError('INVALID_INPUT', 'Artifact is not valid UTF-8.'); }
  if (records.length !== manifest.expectedCounts.records || records.reduce((count, record) => count + record.tokenIds.length, 0) !== manifest.expectedCounts.tokens) throw new DomainError('INVALID_INPUT', 'Record or token count mismatch.');
  const ids = new Set<string>();
  const tokens = new Set<string>();
  for (const record of records) {
    requireString(record.id, 'record.id', 200);
    requireString(record.originalText, 'record.originalText', 50000);
    if (ids.has(record.id)) throw new DomainError('INVALID_INPUT', 'Duplicate record identity.');
    ids.add(record.id);
    for (const id of record.tokenIds) {
      requireString(id, 'token.id', 200);
      if (tokens.has(id)) throw new DomainError('INVALID_INPUT', 'Duplicate word-occurrence identity.');
      tokens.add(id);
    }
  }
  return Object.freeze({ status: 'validated_staging_only' as const, activationAllowed: false as const,
    datasetId: manifest.datasetId, upstreamVersion: manifest.upstreamVersion, sha256: actualHash,
    recordCount: records.length, tokenCount: tokens.size,
    limitation: 'A staging check is not canonical verification. Designated human integrity review and database activation remain required.',
  });
}
