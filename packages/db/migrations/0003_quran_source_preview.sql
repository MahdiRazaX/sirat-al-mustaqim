-- Separate source witness preview. This does not activate canonical or published knowledge.
CREATE SCHEMA sirat_sources AUTHORIZATION sirat_owner;
SET LOCAL ROLE sirat_owner;
REVOKE ALL ON SCHEMA sirat_sources FROM PUBLIC;
ALTER DEFAULT PRIVILEGES IN SCHEMA sirat_sources REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;
ALTER DEFAULT PRIVILEGES IN SCHEMA sirat_sources REVOKE ALL ON TABLES FROM PUBLIC;
CREATE TABLE sirat_sources.quran_imports (
  id text PRIMARY KEY,
  source_id text NOT NULL,
  edition_id text NOT NULL,
  title text NOT NULL,
  upstream_version text NOT NULL,
  script text NOT NULL,
  source_url text NOT NULL CHECK (source_url ~ '^https://(www\.)?tanzil\.net/'),
  license_name text NOT NULL,
  license_url text NOT NULL,
  updates_url text NOT NULL,
  attribution text NOT NULL,
  copyright_notice text NOT NULL,
  raw_artifact bytea NOT NULL,
  artifact_sha256 text NOT NULL UNIQUE CHECK (artifact_sha256 ~ '^[a-f0-9]{64}$'),
  license_snapshot bytea NOT NULL,
  license_sha256 text NOT NULL CHECK (license_sha256 ~ '^[a-f0-9]{64}$'),
  acquisition_manifest jsonb NOT NULL CHECK (jsonb_typeof(acquisition_manifest)='object'),
  surah_count integer NOT NULL CHECK (surah_count=114),
  verse_count integer NOT NULL CHECK (verse_count>0),
  human_verification text NOT NULL DEFAULT 'pending_named_human_verification' CHECK (human_verification='pending_named_human_verification'),
  canonical_approved boolean NOT NULL DEFAULT false CHECK (canonical_approved=false),
  imported_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  CHECK (artifact_sha256=encode(sha256(raw_artifact),'hex')),
  CHECK (license_sha256=encode(sha256(license_snapshot),'hex'))
);
CREATE TABLE sirat_sources.quran_verses (
  import_id text NOT NULL REFERENCES sirat_sources.quran_imports(id),
  surah_number integer NOT NULL CHECK (surah_number BETWEEN 1 AND 114),
  ayah_number integer NOT NULL CHECK (ayah_number>0),
  text_verbatim text NOT NULL CHECK (length(text_verbatim)>0),
  text_sha256 text NOT NULL CHECK (text_sha256 ~ '^[a-f0-9]{64}$'),
  PRIMARY KEY(import_id,surah_number,ayah_number),
  CHECK (text_sha256=encode(sha256(convert_to(text_verbatim,'UTF8')),'hex'))
);
ALTER TABLE sirat_sources.quran_imports ENABLE ROW LEVEL SECURITY;
ALTER TABLE sirat_sources.quran_imports FORCE ROW LEVEL SECURITY;
ALTER TABLE sirat_sources.quran_verses ENABLE ROW LEVEL SECURITY;
ALTER TABLE sirat_sources.quran_verses FORCE ROW LEVEL SECURITY;
CREATE POLICY owner_internal ON sirat_sources.quran_imports TO sirat_owner USING(true) WITH CHECK(true);
CREATE POLICY owner_internal ON sirat_sources.quran_verses TO sirat_owner USING(true) WITH CHECK(true);
CREATE TRIGGER immutable_source_import BEFORE UPDATE OR DELETE ON sirat_sources.quran_imports FOR EACH ROW EXECUTE FUNCTION sirat_core.deny_change();
CREATE TRIGGER immutable_source_verse BEFORE UPDATE OR DELETE ON sirat_sources.quran_verses FOR EACH ROW EXECUTE FUNCTION sirat_core.deny_change();

CREATE FUNCTION sirat_sources.quran_source_preview(p_surah integer,p_ayah integer DEFAULT NULL) RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=pg_catalog,sirat_sources AS $$
DECLARE witness sirat_sources.quran_imports; result jsonb; BEGIN
  IF p_surah IS NULL OR p_surah NOT BETWEEN 1 AND 114 OR (p_ayah IS NOT NULL AND p_ayah<1) THEN
    RAISE EXCEPTION 'Valid source reference required' USING ERRCODE='22023';
  END IF;
  SELECT * INTO witness FROM sirat_sources.quran_imports ORDER BY imported_at DESC,id DESC LIMIT 1;
  IF NOT FOUND THEN RAISE EXCEPTION 'Source preview has not been imported' USING ERRCODE='55000'; END IF;
  IF NOT EXISTS(SELECT 1 FROM sirat_sources.quran_verses WHERE import_id=witness.id AND surah_number=p_surah AND (p_ayah IS NULL OR ayah_number=p_ayah)) THEN
    RAISE EXCEPTION 'Source reference not found' USING ERRCODE='P0002';
  END IF;
  SELECT jsonb_build_object(
    'configured',true,'status','staged',
    'source',jsonb_build_object('id',witness.source_id,'editionId',witness.edition_id,'importId',witness.id,'title',witness.title,
      'version',witness.upstream_version,'script',witness.script,'sourceUrl',witness.source_url,'license',witness.license_name,'licenseUrl',witness.license_url,'updatesUrl',witness.updates_url,
      'attribution',witness.attribution,'copyrightNotice',witness.copyright_notice,'sha256',witness.artifact_sha256,'termsSha256',witness.license_sha256,
      'humanVerification','pending','verificationNote','Pending named human text verification. Automated byte and structure checks are not scholarly approval.',
      'canonicalApproved',false,'verseCount',witness.verse_count,'surahCount',witness.surah_count),
    'surahs',(SELECT jsonb_agg(jsonb_build_object('number',c.surah_number,'ayahCount',c.ayah_count) ORDER BY c.surah_number)
      FROM(SELECT surah_number,count(*)::integer AS ayah_count FROM sirat_sources.quran_verses WHERE import_id=witness.id GROUP BY surah_number)c),
    'surah',jsonb_build_object('number',p_surah),
    'verses',(SELECT jsonb_agg(jsonb_build_object('surah',v.surah_number,'ayah',v.ayah_number,'text',v.text_verbatim,
      'locator',v.surah_number::text||':'||v.ayah_number::text,'textSha256',v.text_sha256) ORDER BY v.ayah_number)
      FROM sirat_sources.quran_verses v WHERE v.import_id=witness.id AND v.surah_number=p_surah AND (p_ayah IS NULL OR v.ayah_number=p_ayah))
  ) INTO result;
  RETURN result;
END $$;
REVOKE ALL ON ALL TABLES IN SCHEMA sirat_sources FROM PUBLIC,sirat_app,sirat_api,sirat_ai,sirat_public_reader;
REVOKE EXECUTE ON ALL FUNCTIONS IN SCHEMA sirat_sources FROM PUBLIC;
GRANT USAGE ON SCHEMA sirat_sources TO sirat_api;
GRANT EXECUTE ON FUNCTION sirat_sources.quran_source_preview(integer,integer) TO sirat_api;
RESET ROLE;
