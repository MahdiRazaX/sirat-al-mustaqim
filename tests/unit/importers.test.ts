import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { DomainError } from '../../packages/domain/src/index';
import { ImportManifest, parseImportManifest, validateImportArtifact } from '../../packages/importers/src/index';

const bytes = new TextEncoder().encode('كِتَاب');
const manifest: ImportManifest = {
  datasetId: 'test_language_fixture', upstreamUrl: 'https://example.invalid/fixture', upstreamVersion: 'fixture-1',
  adapterVersion: 'staging-1', sha256: createHash('sha256').update(bytes).digest('hex'), encoding: 'UTF-8',
  rights: { clearanceId: 'test_only_not_real_permission', status: 'permitted', intendedUses: ['canonical_display'] },
  expectedCounts: { records: 1, tokens: 1 },
  canonicalConvention: { reading: 'Test language fixture; not Quran', script: 'Arabic fixture', numbering: 'one specimen', basmalaPolicy: 'not applicable', tokenization: 'one test token' },
};
const records = [{ id: 'fixture_1', originalText: 'كِتَاب', tokenIds: ['word_1'] }];
function hasCode(code: DomainError['code']) { return (error: unknown) => error instanceof DomainError && error.code === code; }

test('checksum/count validation stages an artifact but never activates a corpus', () => {
  const result = validateImportArtifact(manifest, bytes, records);
  assert.equal(result.status, 'validated_staging_only');
  assert.equal(result.activationAllowed, false);
  assert.equal(result.recordCount, 1);
  assert.equal(result.tokenCount, 1);
  assert.deepEqual(bytes, new TextEncoder().encode('كِتَاب'));
});
test('modified source bytes, unexpected counts and missing versions fail', () => {
  assert.throws(() => validateImportArtifact(manifest, new TextEncoder().encode('كتاب'), records), hasCode('INVALID_INPUT'));
  assert.throws(() => validateImportArtifact({ ...manifest, expectedCounts: { records: 2, tokens: 1 } }, bytes, records), hasCode('INVALID_INPUT'));
  assert.throws(() => parseImportManifest({ ...manifest, upstreamVersion: '' }), hasCode('INVALID_INPUT'));
  assert.throws(() => parseImportManifest({ ...manifest, adapterVersion: null }), hasCode('INVALID_INPUT'));
});
test('rights pending/denied/revoked or missing intended permission block staging', () => {
  for (const status of ['pending', 'denied', 'revoked']) assert.throws(() => validateImportArtifact({ ...manifest, rights: { ...manifest.rights, status } }, bytes, records), hasCode('RIGHTS_BLOCKED'));
  assert.throws(() => validateImportArtifact({ ...manifest, rights: { ...manifest.rights, intendedUses: ['metadata_only'] } }, bytes, records), hasCode('RIGHTS_BLOCKED'));
});
test('duplicate record and occurrence identities fail rather than silently overwrite', () => {
  const expanded = { ...manifest, expectedCounts: { records: 2, tokens: 2 } };
  assert.throws(() => validateImportArtifact(expanded, bytes, [records[0]!, records[0]!]), hasCode('INVALID_INPUT'));
  assert.throws(() => validateImportArtifact(expanded, bytes, [records[0]!, { ...records[0]!, id: 'fixture_2' }]), hasCode('INVALID_INPUT'));
});
test('UTF-8 decoding is fatal and source URL cannot carry credentials or scripts', () => {
  const invalid = new Uint8Array([0xff, 0xfe]);
  const invalidManifest = { ...manifest, sha256: createHash('sha256').update(invalid).digest('hex') };
  assert.throws(() => validateImportArtifact(invalidManifest, invalid, records), hasCode('INVALID_INPUT'));
  for (const upstreamUrl of ['javascript:alert(1)', 'https://user:secret@example.invalid/source']) assert.throws(() => parseImportManifest({ ...manifest, upstreamUrl }), hasCode('INVALID_INPUT'));
});
