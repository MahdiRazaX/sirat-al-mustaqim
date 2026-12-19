import { readGuide } from '../apps/web/lib/study-guide.ts';
import pg from 'pg';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { migrateDatabase } from './db-migrate.mjs';

import { readFile } from 'node:fs/promises';
import { studies } from './reading-list.mjs';

export async function stageStudy(client, notes = null) {
  await client.query('BEGIN');
  try {
    await client.query('SET LOCAL ROLE sirat_owner');
    await client.query('SELECT pg_advisory_xact_lock(1936289559)');
    const { rows: [arabic] } = await client.query('SELECT id FROM sirat_sources.quran_imports WHERE artifact_sha256=$1',
      ['6933e133dd56db778c801bf738848454e43648105a151e8d84d86a7cae39ec5f']);
    if (!arabic) throw new Error('The referenced Arabic edition is required.');
    for (const study of studies) {
      const draft = notes?.[study.id];
      if (notes && !draft?.comparison?.trim()) throw new Error('Study summary missing');
      await client.query(`INSERT INTO sirat_sources.verse_studies (id,import_id,surah,ayah,title,scope,method,visible_in_preview)
        VALUES ($1,$2,$3,$4,$5,$6,'Source identification · working method v1',true) ON CONFLICT (id) DO NOTHING`,
        [study.id, arabic.id, study.surah, study.ayah, study.question, study.scope]);
      if (draft) await client.query(`UPDATE sirat_sources.verse_studies SET comparison_note=$2
        WHERE id=$1 AND import_id=$3 AND comparison_note IS NULL`, [study.id, draft.comparison, arabic.id]);
      if (draft?.guide) {
        const guide = readGuide(draft.guide, study.references.map(([id]) => id));
        await client.query(`UPDATE sirat_sources.verse_studies SET reading_guide=$2
          WHERE id=$1 AND import_id=$3 AND reading_guide IS NULL`, [study.id, guide, arabic.id]);
        // Append only to an identical, unextended draft. Never replace an existing dossier.
        if (guide.dossier) {
          const match = await client.query(`UPDATE sirat_sources.verse_studies SET reading_guide=$2::jsonb
            WHERE id=$1 AND import_id=$3 AND reading_guide=($2::jsonb - 'dossier')
              AND NOT (reading_guide ? 'dossier') RETURNING id`, [study.id, guide, arabic.id]);
          if (!match.rowCount) {
            const same = await client.query('SELECT id FROM sirat_sources.verse_studies WHERE id=$1 AND import_id=$2 AND reading_guide=$3::jsonb', [study.id, arabic.id, guide]);
            if (!same.rowCount) throw new Error('The stored guide differs from the supplied draft.');
          }
        }
      }
      for (const [id, work, tradition, edition, locator, url, question] of study.references) {
        if (draft && !draft[id]?.trim()) throw new Error('Source note missing');
        await client.query(`INSERT INTO sirat_sources.report_references
          (id,work,tradition,digital_edition,locator,source_url,checked_on)
          VALUES ($1,$2,$3,$4,$5,$6,$7::date) ON CONFLICT (id) DO NOTHING`,
          [id, work, tradition, edition + ' digital edition', locator, url, study.checked ?? '2026-12-14']);
        await client.query(`INSERT INTO sirat_sources.study_references (study_id,reference_id,reading_question)
          VALUES ($1,$2,$3) ON CONFLICT (study_id,reference_id) DO NOTHING`, [study.id, id, question]);
        if (draft) await client.query(`UPDATE sirat_sources.study_references SET source_note=$3
          WHERE study_id=$1 AND reference_id=$2 AND source_note IS NULL`, [study.id, id, draft[id]]);
      }
    }
    await client.query('COMMIT');
    return { studies: studies.length, notesProvided: Boolean(notes) };
  } catch (error) { await client.query('ROLLBACK'); throw error; }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const url = new URL(process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL);
  if (url.hostname.endsWith('.neon.tech')) url.searchParams.set('sslmode', 'verify-full');
  const client = new pg.Client({ connectionString: url.href, connectionTimeoutMillis: 15000 });
  try {
    const file = process.argv[2];
    const notes = file ? JSON.parse(await readFile(file, 'utf8')) : null;
    await client.connect();
    await migrateDatabase(client);
    console.log(await stageStudy(client, notes));
  }
  catch (error) { console.error('Could not stage the study:', error.code || error.name); process.exitCode = 1; }
  finally { await client.end(); }
}
