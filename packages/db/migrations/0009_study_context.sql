SET LOCAL ROLE sirat_owner;
-- Only explicit citations in the currently visible draft can supply secondary links.
CREATE FUNCTION sirat_sources.study_context(p_import text)
RETURNS TABLE(surah integer, ayah integer, study text, target text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, sirat_sources AS $$
  WITH citations(id,chapter,lo,hi,anchor,locator) AS (VALUES
    ('straight-path',1,5,5,'comparison-3','1:5'),
    ('ayat-al-kursi',20,5,5,'kafi-8-1-143-1','20:5'),
    ('wilayah',5,54,54,'comparison-4','5:54'),
    ('wilayah',5,56,56,'comparison-4','5:56'),
    ('wilayah',5,67,67,'kafi-1-4-64-4','5:67'),
    ('purification',33,32,32,'comparison-3','33:32'),
    ('purification',33,34,34,'comparison-3','33:34'),
    ('mubahilah',3,59,60,'comparison-4','3:59–61'),
    ('ghadir-khumm',5,55,55,'comparison-1','5:55'),
    ('manzilah',20,30,32,'comparison-3','20:30–32'),
    ('infallibility',53,2,2,'chronology','53:2–4'),
    ('infallibility',53,4,4,'chronology','53:2–4')
  )
  SELECT c.chapter,n.verse,c.id,c.anchor
  FROM citations c JOIN sirat_sources.verse_studies s ON s.id=c.id
  CROSS JOIN LATERAL generate_series(c.lo,c.hi) n(verse)
  LEFT JOIN sirat_sources.study_references r ON r.study_id=c.id AND r.reference_id=c.anchor
  WHERE s.visible_in_preview AND s.import_id=p_import AND s.reading_guide IS NOT NULL
    AND (CASE WHEN c.anchor='chronology' THEN s.reading_guide #>> '{dossier,chronology}'
         WHEN c.anchor LIKE 'comparison-%' THEN
           (s.reading_guide->'compare'->(split_part(c.anchor,'-',2)::integer-1))::text
         ELSE r.source_note END) ~ ('(^|[^0-9])'||c.locator||'([^0-9]|$)')
$$;
REVOKE ALL ON FUNCTION sirat_sources.study_context(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION sirat_sources.study_context(text) TO sirat_api;
-- Search the selected edition only. Normalization never touches the returned text.
CREATE OR REPLACE FUNCTION sirat_sources.search_english(p_terms text, p_phrase boolean, p_linked boolean, p_page integer, p_chapter integer)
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
  ), secondary AS MATERIALIZED (
    SELECT c.surah,c.ayah,jsonb_agg(to_jsonb(c) ORDER BY c.study) AS contexts
    FROM edition e CROSS JOIN LATERAL sirat_sources.study_context(e.arabic_import_id) c
    GROUP BY c.surah,c.ayah
  ), hits AS MATERIALIZED (
    SELECT v.surah_number AS surah,v.ayah_number AS ayah,v.text_verbatim AS text,s.ids AS studies,c.contexts
    FROM sirat_sources.translation_verses v JOIN edition e ON v.edition_id=e.id
    LEFT JOIN (SELECT import_id,surah,ayah,array_agg(id ORDER BY id) AS ids FROM sirat_sources.verse_studies WHERE visible_in_preview GROUP BY import_id,surah,ayah) s ON s.import_id=e.arabic_import_id
      AND s.surah=v.surah_number AND s.ayah=v.ayah_number
    LEFT JOIN secondary c ON c.surah=v.surah_number AND c.ayah=v.ayah_number
    WHERE (p_chapter IS NULL OR v.surah_number=p_chapter)
      AND CASE WHEN p_phrase THEN strpos(' '||regexp_replace(lower(v.text_verbatim),'[^a-z0-9]+',' ','g')||' ', ' '||terms||' ')>0
          ELSE regexp_split_to_array(lower(v.text_verbatim),'[^a-z0-9]+') @> string_to_array(terms,' ') END
  ), page AS (
    SELECT * FROM hits WHERE NOT p_linked OR studies IS NOT NULL OR contexts IS NOT NULL ORDER BY surah,ayah LIMIT 10 OFFSET (p_page-1)*10
  )
  SELECT jsonb_build_object('credit',e.credit,'sourceUrl',e.source_url,'license',e.license,'licenseUrl',e.license_url,
    'sha256',e.artifact_sha256,'total',(SELECT count(*) FROM hits),'linked',(SELECT count(*) FROM hits WHERE studies IS NOT NULL OR contexts IS NOT NULL),
    'verses',coalesce((SELECT jsonb_agg(to_jsonb(p) ORDER BY surah,ayah) FROM page p),'[]'::jsonb))
  INTO result FROM edition e;
  RETURN result;
END $$;
REVOKE ALL ON FUNCTION sirat_sources.search_english(text,boolean,boolean,integer,integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION sirat_sources.search_english(text,boolean,boolean,integer,integer) TO sirat_api;
RESET ROLE;
