import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

// Fingerprints of the publisher's October 9, 2026 Allah Edition and the terms saved at acquisition.
export const edition = {
  id: 'clearquran-itani-allah-2026-10-09',
  arabicSha256: '6933e133dd56db778c801bf738848454e43648105a151e8d84d86a7cae39ec5f',
  textSha256: '138b00041d6013f2dd96e84038529044da53748e8c534942af37edd2a4ca3eb5',
  // The publisher serves this page with or without its analytics script. All displayed text and links match.
  termsHashes: [
    '806d1f531e41af7e9256e49b2d2ec50c4f1ee264942a17f0b321e8cf3a63e3b1',
    '33a426a7b1a9fff1f373e44af9e4ba100f696a8d973ff534edef8cebfb5c0233',
  ],
  downloadUrl: 'https://d.clearquran.com/text/clearquran-txt-allah-edition.zip',
  zipSha256: '3ca939fee6186ce06db165df29dfa2b8e66179c198f41c4924bc2e15be725876',
  date: '2026-10-09',
};
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

export function readTranslation(raw, terms) {
  if (sha256(raw) !== edition.textSha256 || !edition.termsHashes.includes(sha256(terms))) {
    throw new Error('The translation or its saved terms differ from this edition.');
  }
  const verses = [];
  for (const line of new TextDecoder('utf-8', { fatal: true }).decode(raw).split(/\r?\n/u)) {
    if (!line || line.startsWith('#')) continue;
    const fields = /^([1-9]\d{0,2})\|([1-9]\d{0,2})\|(.+)$/u.exec(line);
    if (!fields) throw new Error('The English edition contains an unreadable verse locator.');
    verses.push({ surah: Number(fields[1]), ayah: Number(fields[2]), text: fields[3] });
  }
  return verses;
}

export async function loadTranslation() {
  const base = new URL('../../data/quarantine/clearquran-itani-allah/', import.meta.url);
  const [raw, terms, zip, evidence] = await Promise.all([
    readFile(new URL('clearquran-allah-edition.txt', base)), readFile(new URL('download.html', base)),
    readFile(new URL('source.zip', base)), readFile(new URL('retrieval.json', base), 'utf8'),
  ]);
  const record = JSON.parse(evidence)['source.zip'];
  if (record.url !== edition.downloadUrl || sha256(zip) !== edition.zipSha256) throw new Error('Unexpected publisher archive.');
  return { raw, terms, verses: readTranslation(raw, terms), acquiredAt: record.retrievedAt };
}

export async function importTranslation(client, { raw, terms, acquiredAt }) {
  const verses = readTranslation(raw, terms);
  await client.query('BEGIN');
  try {
    await client.query('SET LOCAL ROLE sirat_owner');
    await client.query('SELECT pg_advisory_xact_lock(1936289558)');
    const { rows: [arabic] } = await client.query('SELECT id FROM sirat_sources.quran_imports WHERE artifact_sha256 = $1', [edition.arabicSha256]);
    if (!arabic) throw new Error('Install the matching Tanzil source edition first.');
    const refs = await client.query('SELECT surah_number, ayah_number FROM sirat_sources.quran_verses WHERE import_id=$1 ORDER BY surah_number, ayah_number', [arabic.id]);
    if (refs.rowCount !== 6236 || verses.length !== refs.rowCount || verses.some((v, i) =>
      v.surah !== refs.rows[i].surah_number || v.ayah !== refs.rows[i].ayah_number)) {
      throw new Error('English locators differ from the selected Arabic edition.');
    }
    const inserted = await client.query(`INSERT INTO sirat_sources.translation_editions
      (id, arabic_import_id, title, translator, edition_date, source_url, credit, license, license_url,
       terms_url, raw_artifact, artifact_sha256, terms_snapshot, terms_sha256, acquired_at)
      VALUES ($1,$2,'ClearQuran · Allah Edition','Talal Itani',$3,'https://clearquran.com/',
       'Translation by Talal Itani, ClearQuran.com','CC BY-ND 4.0','https://creativecommons.org/licenses/by-nd/4.0/',
       'https://clearquran.com/download/',$4,$5,$6,$7,$8) ON CONFLICT(id) DO NOTHING`,
      [edition.id, arabic.id, edition.date, raw, edition.textSha256, terms, sha256(terms), acquiredAt]);
    if (inserted.rowCount) {
      await client.query(`INSERT INTO sirat_sources.translation_verses (edition_id,arabic_import_id,surah_number,ayah_number,text_verbatim)
        SELECT $1,$2,v.surah,v.ayah,v.text FROM jsonb_to_recordset($3::jsonb) AS v(surah integer,ayah integer,text text)`,
        [edition.id, arabic.id, JSON.stringify(verses)]);
      await client.query('INSERT INTO sirat_sources.english_preview_selection VALUES ($1,$2)', [arabic.id, edition.id]);
    }
    const stored = await client.query('SELECT surah_number,ayah_number,text_verbatim FROM sirat_sources.translation_verses WHERE edition_id=$1 ORDER BY surah_number,ayah_number', [edition.id]);
    if (stored.rowCount !== verses.length || stored.rows.some((row, i) => row.surah_number !== verses[i].surah
      || row.ayah_number !== verses[i].ayah || row.text_verbatim !== verses[i].text)) throw new Error('English source round-trip failed.');
    await client.query('COMMIT');
    return { edition: edition.id, verses: verses.length, sha256: edition.textSha256, existing: !inserted.rowCount };
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  }
}
