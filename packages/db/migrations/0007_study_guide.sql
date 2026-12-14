SET LOCAL ROLE sirat_owner;
ALTER TABLE sirat_sources.verse_studies ADD COLUMN reading_guide jsonb
  CHECK (jsonb_typeof(reading_guide) = 'object');

CREATE OR REPLACE FUNCTION sirat_sources.verse_study_preview(p_import text, p_surah integer, p_ayah integer)
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, sirat_sources AS $$
  SELECT coalesce(jsonb_agg(jsonb_build_object(
    'id', s.id, 'title', s.title, 'scope', s.scope, 'comparison', s.comparison_note, 'guide', s.reading_guide, 'method', s.method, 'review', 'pending',
    'surah', s.surah, 'ayah', s.ayah,
    'references', (SELECT jsonb_agg(jsonb_build_object(
      'id', r.id, 'work', r.work, 'tradition', r.tradition, 'edition', r.digital_edition,
      'locator', r.locator, 'url', r.source_url, 'checked', r.checked_on, 'question', sr.reading_question, 'note', sr.source_note
    ) ORDER BY r.work, r.id)
      FROM sirat_sources.study_references sr JOIN sirat_sources.report_references r ON r.id=sr.reference_id
      WHERE sr.study_id=s.id)
  ) ORDER BY s.id), '[]'::jsonb)
  FROM sirat_sources.verse_studies s
  WHERE s.visible_in_preview AND s.import_id = coalesce(p_import, (
    SELECT id FROM sirat_sources.quran_imports ORDER BY imported_at DESC, id DESC LIMIT 1
  )) AND (p_surah IS NULL OR s.surah=p_surah) AND (p_ayah IS NULL OR s.ayah=p_ayah)
$$;
REVOKE ALL ON FUNCTION sirat_sources.verse_study_preview(text,integer,integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION sirat_sources.verse_study_preview(text,integer,integer) TO sirat_api;
RESET ROLE;
