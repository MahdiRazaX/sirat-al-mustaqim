SET LOCAL ROLE sirat_owner;
-- Search the selected edition only. Normalization never touches the returned text.
CREATE FUNCTION sirat_sources.search_english(p_terms text, p_phrase boolean, p_linked boolean, p_page integer, p_chapter integer)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, sirat_sources AS $$
DECLARE
  terms text := trim(regexp_replace(lower(p_terms),'[^a-z0-9]+',' ','g'));
  result jsonb;
BEGIN
  IF terms IS NULL OR terms = '' OR length(p_terms)>200 OR p_page IS NULL OR p_page NOT BETWEEN 1 AND 624
     OR p_chapter NOT BETWEEN 1 AND 114 OR p_phrase IS NULL OR p_linked IS NULL THEN
    RAISE EXCEPTION 'Invalid search' USING ERRCODE='22023';
  END IF;
  WITH edition AS MATERIALIZED (
    SELECT e.id,e.arabic_import_id,e.credit,e.source_url,e.license,e.license_url,e.artifact_sha256 FROM sirat_sources.english_preview_selection s
    JOIN sirat_sources.translation_editions e ON (e.id,e.arabic_import_id)=(s.edition_id,s.arabic_import_id)
    WHERE s.arabic_import_id=(SELECT id FROM sirat_sources.quran_imports ORDER BY imported_at DESC,id DESC LIMIT 1)
  ), hits AS MATERIALIZED (
    SELECT v.surah_number AS surah,v.ayah_number AS ayah,v.text_verbatim AS text,s.ids AS studies
    FROM sirat_sources.translation_verses v JOIN edition e ON v.edition_id=e.id
    LEFT JOIN (SELECT import_id,surah,ayah,array_agg(id ORDER BY id) AS ids FROM sirat_sources.verse_studies WHERE visible_in_preview GROUP BY import_id,surah,ayah) s ON s.import_id=e.arabic_import_id
      AND s.surah=v.surah_number AND s.ayah=v.ayah_number
    WHERE (p_chapter IS NULL OR v.surah_number=p_chapter)
      AND CASE WHEN p_phrase THEN strpos(' '||regexp_replace(lower(v.text_verbatim),'[^a-z0-9]+',' ','g')||' ', ' '||terms||' ')>0
          ELSE regexp_split_to_array(lower(v.text_verbatim),'[^a-z0-9]+') @> string_to_array(terms,' ') END
  ), page AS (
    SELECT * FROM hits WHERE NOT p_linked OR studies IS NOT NULL ORDER BY surah,ayah LIMIT 10 OFFSET (p_page-1)*10
  )
  SELECT jsonb_build_object('credit',e.credit,'sourceUrl',e.source_url,'license',e.license,'licenseUrl',e.license_url,
    'sha256',e.artifact_sha256,'total',(SELECT count(*) FROM hits),'linked',(SELECT count(studies) FROM hits),
    'verses',coalesce((SELECT jsonb_agg(to_jsonb(p) ORDER BY surah,ayah) FROM page p),'[]'::jsonb))
  INTO result FROM edition e;
  RETURN result;
END $$;
REVOKE ALL ON FUNCTION sirat_sources.search_english(text,boolean,boolean,integer,integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION sirat_sources.search_english(text,boolean,boolean,integer,integer) TO sirat_api;
RESET ROLE;
