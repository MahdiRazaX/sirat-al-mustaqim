import pg from 'pg';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { migrateDatabase } from './db-migrate.mjs';

// Only bibliographic metadata and reading questions. Upstream report text stays with its edition.
const references = [
  ['kafi-8-1-143-1', 'Al-Kāfī', 'Twelver Shia', 'Thaqalayn digital edition', 'Volume 8, book 1, chapter 143, hadith 1',
   'https://thaqalayn.com/hadith/8/1/143/1', 'Which part of the verse appears in the account of Zaynab the perfume seller?'],
  ['muslim-810', 'Ṣaḥīḥ Muslim', 'Sunni', 'Sunnah.com digital edition', 'Hadith 810 · book 6, hadith 313',
   'https://sunnah.com/muslim:810', 'How does Ubayy ibn Kaʿb identify the verse in his reply?'],
  ['abudawud-1460', 'Sunan Abī Dāwūd', 'Sunni', 'Sunnah.com digital edition', 'Hadith 1460 · book 8, hadith 45',
   'https://sunnah.com/abudawud:1460', 'How does this account of Ubayy’s reply compare with the wording in Muslim 810?'],
];
const studyId = 'ayat-al-kursi';
export async function stageStudy(client) {
  await client.query('BEGIN');
  try {
    await client.query('SET LOCAL ROLE sirat_owner');
    await client.query('SELECT pg_advisory_xact_lock(1936289559)');
    const { rows: [arabic] } = await client.query('SELECT id FROM sirat_sources.quran_imports WHERE artifact_sha256=$1',
      ['6933e133dd56db778c801bf738848454e43648105a151e8d84d86a7cae39ec5f']);
    if (!arabic) throw new Error('The referenced Arabic edition is required.');
    await client.query(`INSERT INTO sirat_sources.verse_studies (id,import_id,surah,ayah,title,scope,method,visible_in_preview)
      VALUES ($1,$2,2,255,$3,$4,$5,true) ON CONFLICT (id) DO NOTHING`,
      [studyId, arabic.id, 'How do these reports use Ayat al-Kursi?',
       'Compare which words of Quran 2:255 each report cites and the question those words address.',
       'Source identification · working method v1']);
    for (const [id, work, tradition, edition, locator, url, question] of references) {
      await client.query(`INSERT INTO sirat_sources.report_references
        (id,work,tradition,digital_edition,locator,source_url,checked_on) VALUES ($1,$2,$3,$4,$5,$6,DATE '2026-12-14') ON CONFLICT (id) DO NOTHING`,
        [id, work, tradition, edition, locator, url]);
      await client.query(`INSERT INTO sirat_sources.study_references (study_id,reference_id,reading_question)
        VALUES ($1,$2,$3) ON CONFLICT (study_id,reference_id) DO NOTHING`, [studyId, id, question]);
    }
    await client.query('COMMIT');
    return { study: studyId, references: references.length };
  } catch (error) { await client.query('ROLLBACK'); throw error; }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const url = new URL(process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL);
  if (url.hostname.endsWith('.neon.tech')) url.searchParams.set('sslmode', 'verify-full');
  const client = new pg.Client({ connectionString: url.href, connectionTimeoutMillis: 15000 });
  try { await client.connect(); await migrateDatabase(client); console.log(await stageStudy(client)); }
  catch (error) { console.error('Could not stage the study:', error.code || error.name); process.exitCode = 1; }
  finally { await client.end(); }
}
