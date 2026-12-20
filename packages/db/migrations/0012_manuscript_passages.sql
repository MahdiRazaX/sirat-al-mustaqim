SET LOCAL ROLE sirat_owner;
-- Catalogue ranges only. These are not readings, transcriptions or variant judgments.
CREATE FUNCTION sirat_sources.manuscript_passages()
RETURNS TABLE(id text,title text,surah integer,ayah integer,first_ayah integer,last_ayah integer)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, sirat_sources AS $$
  WITH ranges(record,chapter,lo,hi) AS (VALUES
    ('mingana-1572a',18,17,31),('mingana-1572a',19,91,98),('mingana-1572a',20,1,40)
  )
  SELECT h.id,h.title,r.chapter,n.verse,r.lo,r.hi
  FROM ranges r JOIN sirat_sources.heritage_accounts h ON h.id=r.record
  CROSS JOIN LATERAL generate_series(r.lo,r.hi) n(verse)
  WHERE h.visible_in_preview AND h.collection='Manuscripts and textual transmission'
    AND h.source_url='https://www.birmingham.ac.uk/facilities/cadbury/birmingham-quran-mingana-collection/birmingham-quran/faqs'
$$;
REVOKE ALL ON FUNCTION sirat_sources.manuscript_passages() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION sirat_sources.manuscript_passages() TO sirat_api;
CREATE OR REPLACE FUNCTION sirat_sources.search_english(p_terms text, p_phrase boolean, p_linked boolean, p_page integer, p_chapter integer, p_manuscript boolean)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, sirat_sources AS $$
DECLARE
  terms text := trim(regexp_replace(lower(p_terms),'[^a-z0-9]+',' ','g'));
  result jsonb;
BEGIN
  IF terms IS NULL OR terms = '' OR length(p_terms)>200 OR p_page IS NULL OR p_page NOT BETWEEN 1 AND 624
     OR p_chapter NOT BETWEEN 1 AND 114 OR p_phrase IS NULL OR p_linked IS NULL OR p_manuscript IS NULL OR (p_linked AND p_manuscript) THEN
    RAISE EXCEPTION 'Invalid search' USING ERRCODE='22023';
  END IF;
  WITH edition AS MATERIALIZED (
    SELECT e.id,e.arabic_import_id,e.credit,e.source_url,e.license,e.license_url,e.artifact_sha256 FROM sirat_sources.english_preview_selection s
    JOIN sirat_sources.translation_editions e ON (e.id,e.arabic_import_id)=(s.edition_id,s.arabic_import_id)
    WHERE s.arabic_import_id=(SELECT id FROM sirat_sources.quran_imports ORDER BY imported_at DESC,id DESC LIMIT 1)
  ), secondary AS MATERIALIZED (
    SELECT c.surah,c.ayah,jsonb_agg(to_jsonb(c) ORDER BY c.study) AS contexts
    FROM edition e CROSS JOIN LATERAL sirat_sources.study_context(e.arabic_import_id) c
    GROUP BY c.surah,c.ayah
  ), manuscripts AS MATERIALIZED (
    SELECT m.surah,m.ayah,jsonb_agg(to_jsonb(m) ORDER BY m.id) AS witnesses
    FROM sirat_sources.manuscript_passages() m GROUP BY m.surah,m.ayah
  ), hits AS MATERIALIZED (
    SELECT v.surah_number AS surah,v.ayah_number AS ayah,v.text_verbatim AS text,s.ids AS studies,c.contexts,m.witnesses
    FROM sirat_sources.translation_verses v JOIN edition e ON v.edition_id=e.id
    LEFT JOIN (SELECT import_id,surah,ayah,array_agg(id ORDER BY id) AS ids FROM sirat_sources.verse_studies WHERE visible_in_preview GROUP BY import_id,surah,ayah) s ON s.import_id=e.arabic_import_id
      AND s.surah=v.surah_number AND s.ayah=v.ayah_number
    LEFT JOIN secondary c ON c.surah=v.surah_number AND c.ayah=v.ayah_number
    LEFT JOIN manuscripts m ON m.surah=v.surah_number AND m.ayah=v.ayah_number
    WHERE (p_chapter IS NULL OR v.surah_number=p_chapter)
      AND CASE WHEN p_phrase THEN strpos(' '||regexp_replace(lower(v.text_verbatim),'[^a-z0-9]+',' ','g')||' ', ' '||terms||' ')>0
          ELSE regexp_split_to_array(lower(v.text_verbatim),'[^a-z0-9]+') @> string_to_array(terms,' ') END
  ), page AS (
    SELECT * FROM hits WHERE (NOT p_linked OR studies IS NOT NULL OR contexts IS NOT NULL)
      AND (NOT p_manuscript OR witnesses IS NOT NULL) ORDER BY surah,ayah LIMIT 10 OFFSET (p_page-1)*10
  )
  SELECT jsonb_build_object('credit',e.credit,'sourceUrl',e.source_url,'license',e.license,'licenseUrl',e.license_url,
    'sha256',e.artifact_sha256,'total',(SELECT count(*) FROM hits),'linked',(SELECT count(*) FROM hits WHERE studies IS NOT NULL OR contexts IS NOT NULL),
    'manuscripts',(SELECT count(witnesses) FROM hits),
    'verses',coalesce((SELECT jsonb_agg(to_jsonb(p) ORDER BY surah,ayah) FROM page p),'[]'::jsonb))
  INTO result FROM edition e;
  RETURN result;
END $$;
REVOKE ALL ON FUNCTION sirat_sources.search_english(text,boolean,boolean,integer,integer,boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION sirat_sources.search_english(text,boolean,boolean,integer,integer,boolean) TO sirat_api;
-- Preserve the existing client signature during deployment.
CREATE OR REPLACE FUNCTION sirat_sources.search_english(p_terms text, p_phrase boolean, p_linked boolean, p_page integer, p_chapter integer)
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, sirat_sources AS $$
  SELECT sirat_sources.search_english(p_terms,p_phrase,p_linked,p_page,p_chapter,false)
$$;
RESET ROLE;
