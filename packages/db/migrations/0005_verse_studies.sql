-- A protected bibliographic index. These tables cannot represent a published finding.
SET LOCAL ROLE sirat_owner;
CREATE TABLE sirat_sources.verse_studies (
  id text PRIMARY KEY CHECK (id ~ '^[a-z0-9-]+$'),
  import_id text NOT NULL,
  surah integer NOT NULL,
  ayah integer NOT NULL,
  title text NOT NULL,
  scope text NOT NULL,
  method text NOT NULL,
  visible_in_preview boolean NOT NULL DEFAULT false,
  FOREIGN KEY (import_id, surah, ayah) REFERENCES sirat_sources.quran_verses
);
CREATE TABLE sirat_sources.report_references (
  id text PRIMARY KEY CHECK (id ~ '^[a-z0-9-]+$'),
  work text NOT NULL,
  tradition text NOT NULL,
  digital_edition text NOT NULL,
  locator text NOT NULL,
  source_url text UNIQUE NOT NULL CHECK (source_url ~ '^https://[^/]+/'),
  checked_on date NOT NULL
);
CREATE TABLE sirat_sources.study_references (
  study_id text NOT NULL REFERENCES sirat_sources.verse_studies,
  reference_id text NOT NULL REFERENCES sirat_sources.report_references,
  reading_question text NOT NULL,
  PRIMARY KEY (study_id, reference_id)
);

ALTER TABLE sirat_sources.verse_studies ENABLE ROW LEVEL SECURITY;
ALTER TABLE sirat_sources.verse_studies FORCE ROW LEVEL SECURITY;
CREATE POLICY owner_internal ON sirat_sources.verse_studies TO sirat_owner USING (true) WITH CHECK (true);
ALTER TABLE sirat_sources.report_references ENABLE ROW LEVEL SECURITY;
ALTER TABLE sirat_sources.report_references FORCE ROW LEVEL SECURITY;
CREATE POLICY owner_internal ON sirat_sources.report_references TO sirat_owner USING (true) WITH CHECK (true);
ALTER TABLE sirat_sources.study_references ENABLE ROW LEVEL SECURITY;
ALTER TABLE sirat_sources.study_references FORCE ROW LEVEL SECURITY;
CREATE POLICY owner_internal ON sirat_sources.study_references TO sirat_owner USING (true) WITH CHECK (true);
REVOKE ALL ON sirat_sources.verse_studies, sirat_sources.report_references, sirat_sources.study_references
  FROM PUBLIC, sirat_api, sirat_app, sirat_ai, sirat_public_reader;

CREATE FUNCTION sirat_sources.verse_study_preview(p_import text, p_surah integer, p_ayah integer)
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, sirat_sources AS $$
  SELECT coalesce(jsonb_agg(jsonb_build_object(
    'id', s.id, 'title', s.title, 'scope', s.scope, 'method', s.method, 'review', 'pending',
    'surah', s.surah, 'ayah', s.ayah,
    'references', (SELECT jsonb_agg(jsonb_build_object(
      'id', r.id, 'work', r.work, 'tradition', r.tradition, 'edition', r.digital_edition,
      'locator', r.locator, 'url', r.source_url, 'checked', r.checked_on, 'question', sr.reading_question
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
