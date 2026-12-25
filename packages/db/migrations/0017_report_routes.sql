SET LOCAL ROLE sirat_owner;
ALTER TABLE sirat_sources.report_references ADD COLUMN transmission_routes jsonb
  CHECK (jsonb_typeof(transmission_routes) = 'object');
CREATE OR REPLACE FUNCTION sirat_sources.verse_study_preview(p_import text, p_surah integer, p_ayah integer)
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, sirat_sources AS $$
  WITH current_import AS MATERIALIZED (
    SELECT coalesce(p_import, (SELECT id FROM sirat_sources.quran_imports
      ORDER BY imported_at DESC, id DESC LIMIT 1)) AS id
  ), links AS MATERIALIZED (
    SELECT c.study,jsonb_agg(to_jsonb(c) ORDER BY c.surah,c.ayah) AS contexts
    FROM current_import i CROSS JOIN LATERAL sirat_sources.study_context(i.id) c
    GROUP BY c.study
  )
  SELECT coalesce(jsonb_agg(jsonb_build_object(
    'contexts', coalesce(l.contexts,'[]'::jsonb),
    'id', s.id, 'title', s.title, 'scope', s.scope, 'comparison', s.comparison_note, 'guide', s.reading_guide, 'method', s.method, 'review', 'pending',
    'surah', s.surah, 'ayah', s.ayah,
    'references', (SELECT jsonb_agg(jsonb_build_object(
      'id', r.id, 'work', r.work, 'tradition', r.tradition, 'edition', r.digital_edition,
      'locator', r.locator, 'url', r.source_url, 'checked', r.checked_on, 'question', sr.reading_question, 'note', sr.source_note, 'transmission', r.transmission_routes
    ) ORDER BY r.work, r.id)
      FROM sirat_sources.study_references sr JOIN sirat_sources.report_references r ON r.id=sr.reference_id
      WHERE sr.study_id=s.id)
  ) ORDER BY s.id), '[]'::jsonb)
  FROM sirat_sources.verse_studies s
  JOIN current_import i ON i.id=s.import_id
  LEFT JOIN links l ON l.study=s.id
  WHERE s.visible_in_preview AND (p_surah IS NULL OR s.surah=p_surah) AND (p_ayah IS NULL OR s.ayah=p_ayah)
$$;
REVOKE ALL ON FUNCTION sirat_sources.verse_study_preview(text,integer,integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION sirat_sources.verse_study_preview(text,integer,integer) TO sirat_api;
RESET ROLE;
