// Administrative source-witness import. No canonical or scholarly activation exists here.
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const workspace = fileURLToPath(new URL('../../', import.meta.url));
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const fail = message => { throw new Error(message); };
function officialUrl(value) {
  try { const url = new URL(value); return url.protocol === 'https:' && ['tanzil.net', 'www.tanzil.net'].includes(url.hostname) && !url.username && !url.password; }
  catch { return false; }
}

export function parseTanzilArtifact(bytes, manifest) {
  if (!Buffer.isBuffer(bytes)) bytes = Buffer.from(bytes);
  if (!/^[a-f0-9]{64}$/.test(manifest.sha256 || '') || digest(bytes) !== manifest.sha256) fail('Raw artifact SHA-256 differs from the acquisition record.');
  if (bytes.length !== manifest.byteLength || manifest.encoding !== 'UTF-8') fail('Artifact byte length or encoding differs from the acquisition record.');
  let decoded;
  try { decoded = new TextDecoder('utf-8', { fatal: true }).decode(bytes); }
  catch { fail('Artifact is not strict UTF-8.'); }
  const verses = [];
  const counts = new Map();
  let lastSurah = 0;
  let lastAyah = 0;
  for (const line of decoded.split(/\r?\n/u)) {
    if (line === '' || line.startsWith('#')) continue;
    const match = /^([1-9]\d{0,2})\|([1-9]\d{0,2})\|(.+)$/u.exec(line);
    if (!match) fail('Malformed indexed source row.');
    const surah = Number(match[1]);
    const ayah = Number(match[2]);
    const text = match[3]; // Never trim, normalize, split basmalah, or alter source text.
    if (surah < 1 || surah > 114 || (surah === lastSurah ? ayah !== lastAyah + 1 : surah !== lastSurah + 1 || ayah !== 1)) fail('Source references are duplicate, missing, or out of order.');
    lastSurah = surah;
    lastAyah = ayah;
    counts.set(surah, (counts.get(surah) || 0) + 1);
    verses.push({ surah, ayah, text, textSha256: digest(Buffer.from(text, 'utf8')) });
  }
  if (counts.size !== 114 || manifest.counts?.surahs !== counts.size || manifest.counts?.verses !== verses.length) fail('Observed inventory differs from the acquisition manifest.');
  for (let surah = 1; surah <= 114; surah++) {
    if (!Number.isInteger(manifest.perSurahVerseCounts?.[surah]) || counts.get(surah) !== manifest.perSurahVerseCounts[surah]) fail('A surah count differs from the acquisition manifest.');
  }
  if (!decoded.includes(`Tanzil Quran Text (Uthmani, Version ${manifest.upstreamVersion})`) || !decoded.includes('PLEASE DO NOT REMOVE OR CHANGE THIS COPYRIGHT BLOCK')) fail('The upstream version or notice is missing.');
  return { verses, counts, rawSha256: manifest.sha256 };
}

export async function loadTanzilAcquisition(manifestPath) {
  const path = resolve(manifestPath);
  const manifest = JSON.parse(await readFile(path, 'utf8'));
  if (manifest.template !== false || manifest.approvedCanonical !== false || manifest.approvedScholarlyPublication !== false
    || !Array.isArray(manifest.humanIntegrityApprovals) || manifest.humanIntegrityApprovals.length !== 0
    || manifest.status !== 'quarantined_source_preview_pending_named_human_verification') fail('This importer accepts only a pending, unapproved source witness.');
  if (!officialUrl(manifest.upstreamUrl) || !officialUrl(manifest.artifactUrl) || !officialUrl(manifest.termsEvidence?.url)
    || !officialUrl(manifest.displayAttribution?.sourceUrl) || !officialUrl(manifest.displayAttribution?.updatesUrl)
    || !officialUrl(manifest.displayAttribution?.licenseUrl)) fail('Official Tanzil provenance URLs are required.');
  for (const field of ['sourceRegisterId', 'sourceEditionId', 'upstreamName', 'upstreamVersion', 'licenseIdentifier']) {
    if (typeof manifest[field] !== 'string' || !manifest[field].trim()) fail('Required source identity or license metadata is absent.');
  }
  const raw = await readFile(resolve(workspace, manifest.rawArtifactPath));
  const terms = await readFile(resolve(workspace, manifest.termsEvidence.path));
  if (digest(terms) !== manifest.termsEvidence.sha256 || terms.length !== manifest.termsEvidence.byteLength) fail('Saved official terms differ from the recorded snapshot.');
  const noticeRecord = manifest.requiredNotices?.[0];
  if (!noticeRecord || typeof noticeRecord.text !== 'string' || !noticeRecord.upstreamRawNoticePreserved) fail('The complete original upstream notice is required.');
  const noticeBytes = await readFile(resolve(workspace, noticeRecord.noticeTextPath));
  if (digest(noticeBytes) !== noticeRecord.noticeTextSha256 || noticeBytes.toString('utf8') !== noticeRecord.text) fail('The preserved upstream notice has changed.');
  if (!noticeRecord.text.includes('CHANGING IT IS NOT ALLOWED') || !noticeRecord.text.includes('Tanzil Project')) fail('The source-specific verbatim terms are absent.');
  const parsed = parseTanzilArtifact(raw, manifest);
  const rawNotice = new TextDecoder('utf-8', { fatal: true }).decode(raw).split(/\r?\n/u)
    .filter(line => line.startsWith('#')).map(line => line.slice(line.startsWith('# ') ? 2 : 1)).join('\n') + '\n';
  if (rawNotice !== noticeRecord.text) fail('The display notice must reproduce the complete upstream raw comment block.');
  return { manifest, raw, terms, notice: noticeRecord.text, ...parsed };
}

export async function verifyTanzilSource(client, acquisition) {
  const { manifest, raw, terms, notice, verses } = acquisition;
  const result = await client.query('SELECT * FROM sirat_sources.quran_imports WHERE artifact_sha256=$1', [manifest.sha256]);
  const stored = result.rows[0];
  if (!stored || !stored.raw_artifact.equals(raw) || !stored.license_snapshot.equals(terms) || stored.copyright_notice !== notice
    || stored.edition_id !== manifest.sourceEditionId || stored.source_id !== manifest.sourceRegisterId
    || stored.human_verification !== 'pending_named_human_verification' || stored.canonical_approved !== false) fail('Stored source witness or its pending status does not match the acquisition.');
  const rows = await client.query('SELECT surah_number,ayah_number,text_verbatim,text_sha256 FROM sirat_sources.quran_verses WHERE import_id=$1 ORDER BY surah_number,ayah_number', [stored.id]);
  if (rows.rows.length !== verses.length || stored.verse_count !== verses.length || stored.surah_count !== 114) fail('Stored source inventory differs from the original artifact.');
  for (let index = 0; index < verses.length; index++) {
    const original = verses[index];
    const row = rows.rows[index];
    if (row.surah_number !== original.surah || row.ayah_number !== original.ayah || row.text_verbatim !== original.text
      || row.text_sha256 !== original.textSha256 || digest(Buffer.from(row.text_verbatim, 'utf8')) !== original.textSha256) fail('A stored source field changed during ingest or serialization.');
  }
  return { importId: stored.id, sourceId: stored.source_id, editionId: stored.edition_id, sha256: manifest.sha256,
    surahCount: 114, verseCount: verses.length, status: 'staged', humanVerification: 'pending', canonicalApproved: false };
}

export async function importTanzilSource(client, acquisition) {
  const { manifest, raw, terms, notice, verses } = acquisition;
  await client.query('BEGIN');
  try {
    await client.query('SET LOCAL ROLE sirat_owner');
    await client.query('SELECT pg_advisory_xact_lock(1936289557)');
    if ((await client.query('SHOW server_encoding')).rows[0].server_encoding !== 'UTF8') fail('Source storage requires a UTF-8 database.');
    const existing = await client.query('SELECT id FROM sirat_sources.quran_imports WHERE artifact_sha256=$1', [manifest.sha256]);
    if (!existing.rows.length) {
      const importId = `tanzil-uthmani-${manifest.upstreamVersion}-${manifest.sha256.slice(0, 16)}`;
      await client.query(`INSERT INTO sirat_sources.quran_imports
        (id,source_id,edition_id,title,upstream_version,script,source_url,license_name,license_url,updates_url,attribution,copyright_notice,
        raw_artifact,artifact_sha256,license_snapshot,license_sha256,acquisition_manifest,surah_count,verse_count)
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17::jsonb,$18,$19)`,
      [importId, manifest.sourceRegisterId, manifest.sourceEditionId, manifest.upstreamName, manifest.upstreamVersion,
        manifest.canonicalConvention.script, manifest.displayAttribution.sourceUrl, manifest.licenseIdentifier,
        manifest.displayAttribution.licenseUrl, manifest.displayAttribution.updatesUrl,
        `${manifest.displayAttribution.sourceName} · ${manifest.displayAttribution.textType}`,
        notice, raw, manifest.sha256, terms, manifest.termsEvidence.sha256, JSON.stringify(manifest), 114, verses.length]);
      for (let offset = 0; offset < verses.length; offset += 300) {
        await client.query(`INSERT INTO sirat_sources.quran_verses(import_id,surah_number,ayah_number,text_verbatim,text_sha256)
          SELECT $1,v.surah,v.ayah,v.text,v."textSha256" FROM jsonb_to_recordset($2::jsonb) AS v(surah integer,ayah integer,text text,"textSha256" text)`,
        [importId, JSON.stringify(verses.slice(offset, offset + 300))]);
      }
    }
    const report = await verifyTanzilSource(client, acquisition);
    await client.query('COMMIT');
    return { ...report, alreadyPresent: existing.rows.length > 0 };
  } catch (error) { await client.query('ROLLBACK'); throw error; }
}
