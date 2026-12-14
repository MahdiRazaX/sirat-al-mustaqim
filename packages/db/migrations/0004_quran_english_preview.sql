-- Keep the English edition independently attributable and bound to the Arabic edition it was aligned with.
SET LOCAL ROLE sirat_owner;

CREATE TABLE sirat_sources.translation_editions (
  id text PRIMARY KEY,
  arabic_import_id text NOT NULL REFERENCES sirat_sources.quran_imports(id),
  title text NOT NULL,
  translator text NOT NULL,
  edition_date date NOT NULL,
  source_url text NOT NULL,
  credit text NOT NULL,
  license text NOT NULL,
  license_url text NOT NULL,
  terms_url text NOT NULL,
  raw_artifact bytea NOT NULL,
  artifact_sha256 text NOT NULL UNIQUE CHECK (artifact_sha256 = encode(sha256(raw_artifact), 'hex')),
  terms_snapshot bytea NOT NULL,
  terms_sha256 text NOT NULL CHECK (terms_sha256 = encode(sha256(terms_snapshot), 'hex')),
  acquired_at timestamptz NOT NULL,
  UNIQUE (id, arabic_import_id)
);

CREATE TABLE sirat_sources.translation_verses (
  edition_id text NOT NULL,
  arabic_import_id text NOT NULL,
  surah_number integer NOT NULL,
  ayah_number integer NOT NULL,
  text_verbatim text NOT NULL CHECK (length(text_verbatim) > 0),
  PRIMARY KEY (edition_id, surah_number, ayah_number),
  FOREIGN KEY (edition_id, arabic_import_id) REFERENCES sirat_sources.translation_editions(id, arabic_import_id),
  FOREIGN KEY (arabic_import_id, surah_number, ayah_number) REFERENCES sirat_sources.quran_verses(import_id, surah_number, ayah_number)
);

-- Administrators can withdraw a preview by removing its selection while retaining its evidence.
CREATE TABLE sirat_sources.english_preview_selection (
  arabic_import_id text PRIMARY KEY,
  edition_id text NOT NULL,
  FOREIGN KEY (edition_id, arabic_import_id) REFERENCES sirat_sources.translation_editions(id, arabic_import_id)
);

ALTER TABLE sirat_sources.translation_editions ENABLE ROW LEVEL SECURITY;
ALTER TABLE sirat_sources.translation_editions FORCE ROW LEVEL SECURITY;
CREATE POLICY owner_internal ON sirat_sources.translation_editions TO sirat_owner USING (true) WITH CHECK (true);
ALTER TABLE sirat_sources.translation_verses ENABLE ROW LEVEL SECURITY;
ALTER TABLE sirat_sources.translation_verses FORCE ROW LEVEL SECURITY;
CREATE POLICY owner_internal ON sirat_sources.translation_verses TO sirat_owner USING (true) WITH CHECK (true);
ALTER TABLE sirat_sources.english_preview_selection ENABLE ROW LEVEL SECURITY;
ALTER TABLE sirat_sources.english_preview_selection FORCE ROW LEVEL SECURITY;
CREATE POLICY owner_internal ON sirat_sources.english_preview_selection TO sirat_owner USING (true) WITH CHECK (true);
CREATE TRIGGER immutable_translation BEFORE UPDATE OR DELETE ON sirat_sources.translation_editions
  FOR EACH ROW EXECUTE FUNCTION sirat_core.deny_change();
CREATE TRIGGER immutable_translation_text BEFORE UPDATE OR DELETE ON sirat_sources.translation_verses
  FOR EACH ROW EXECUTE FUNCTION sirat_core.deny_change();

CREATE FUNCTION sirat_sources.quran_english_preview(p_import text, p_surah integer, p_ayah integer)
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, sirat_sources AS $$
  SELECT jsonb_build_object(
    'editionId', e.id, 'title', e.title, 'translator', e.translator, 'editionDate', e.edition_date,
    'sourceUrl', e.source_url, 'credit', e.credit, 'license', e.license, 'licenseUrl', e.license_url,
    'termsUrl', e.terms_url, 'sha256', e.artifact_sha256, 'language', 'en', 'status', 'staged',
    'verses', (SELECT jsonb_agg(jsonb_build_object('surah', v.surah_number, 'ayah', v.ayah_number,
                  'text', v.text_verbatim) ORDER BY v.ayah_number)
               FROM sirat_sources.translation_verses v
               WHERE v.edition_id = e.id AND v.surah_number = p_surah
                 AND (p_ayah IS NULL OR v.ayah_number = p_ayah)))
  FROM sirat_sources.english_preview_selection s
  JOIN sirat_sources.translation_editions e ON e.id = s.edition_id
  WHERE s.arabic_import_id = p_import
$$;

CREATE INDEX quran_verse_text_by_import ON sirat_sources.quran_verses(import_id, text_sha256);
CREATE FUNCTION sirat_sources.locate_quran_verse(p_hash text)
RETURNS TABLE (surah integer, ayah integer)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, sirat_sources AS $$
  SELECT v.surah_number, v.ayah_number
  FROM sirat_sources.quran_verses v
  WHERE v.import_id = (SELECT id FROM sirat_sources.quran_imports ORDER BY imported_at DESC, id DESC LIMIT 1)
    AND v.text_sha256 = p_hash
  ORDER BY v.surah_number, v.ayah_number
$$;

REVOKE ALL ON sirat_sources.translation_editions, sirat_sources.translation_verses,
  sirat_sources.english_preview_selection FROM PUBLIC, sirat_app, sirat_api, sirat_ai, sirat_public_reader;
REVOKE ALL ON FUNCTION sirat_sources.quran_english_preview(text, integer, integer),
  sirat_sources.locate_quran_verse(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION sirat_sources.quran_english_preview(text, integer, integer),
  sirat_sources.locate_quran_verse(text) TO sirat_api;
RESET ROLE;
