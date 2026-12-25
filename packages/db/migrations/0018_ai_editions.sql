-- Autonomous secondary analysis. No write access to witnesses or human endorsements.
CREATE SCHEMA sirat_editions AUTHORIZATION sirat_owner;
SET LOCAL ROLE sirat_owner;
REVOKE ALL ON SCHEMA sirat_editions FROM PUBLIC;
GRANT USAGE ON SCHEMA sirat_editions TO sirat_ai,sirat_api,sirat_public_reader;

CREATE TABLE sirat_editions.history(
 sequence bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 study text NOT NULL, evidence text NOT NULL, digest text NOT NULL,
 issued timestamptz NOT NULL DEFAULT clock_timestamp(),
 actor text NOT NULL DEFAULT session_user, document jsonb NOT NULL
);
CREATE INDEX ON sirat_editions.history(study,sequence DESC);
REVOKE ALL ON sirat_editions.history FROM PUBLIC,sirat_ai,sirat_api,sirat_public_reader;

CREATE FUNCTION sirat_editions.publish(snapshot jsonb, analysis jsonb) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog AS $$
DECLARE
 r jsonb; ref jsonb; doc jsonb; last_doc jsonb; key text; evidence_hash text;
 citations jsonb := '[]'; revision text;
BEGIN
 PERFORM pg_advisory_xact_lock(1936289557);
 SELECT x INTO STRICT r FROM jsonb_array_elements(sirat_sources.verse_study_preview(NULL,NULL,NULL)) x
 WHERE x->>'id'=snapshot->>'id';
 IF r IS DISTINCT FROM snapshot OR jsonb_typeof(analysis) IS DISTINCT FROM 'object'
   OR analysis - ARRAY['answer','challenge','test','model','scope'] <> '{}'::jsonb
   OR analysis->>'scope' IS DISTINCT FROM 'original-analysis-links-only'
 THEN RAISE EXCEPTION 'Missing documentation or stale evidence'; END IF;
 FOREACH key IN ARRAY ARRAY['answer','challenge','test','model'] LOOP
   IF jsonb_typeof(analysis->key) IS DISTINCT FROM 'string'
     OR length(trim(analysis->>key)) NOT BETWEEN (CASE WHEN key='model' THEN 3 ELSE 32 END) AND 900
     OR analysis->>key ~ '[[:cntrl:]<>]' THEN RAISE EXCEPTION 'Incomplete review'; END IF;
 END LOOP;
 IF nullif(trim(r#>>'{guide,dossier,proposition}'),'') IS NULL
   OR jsonb_array_length(r->'references') < 2 THEN RAISE EXCEPTION 'Incomplete study'; END IF;
 FOR ref IN SELECT value FROM jsonb_array_elements(r->'references') LOOP
   FOREACH key IN ARRAY ARRAY['id','edition','work','locator','url','checked','tradition'] LOOP
     IF nullif(trim(ref->>key),'') IS NULL THEN RAISE EXCEPTION 'Missing citation'; END IF;
   END LOOP;
   IF ref->>'url' !~ '^https://(thaqalayn[.]com|quran[.]com|al-islam[.]org|corpus[.]quran[.]com|sunnah[.]com|quran[.]ksu[.]edu[.]sa)/[^[:space:]]+$'
   THEN RAISE EXCEPTION 'Invalid source link'; END IF;
   citations:=citations||jsonb_build_array(jsonb_build_object('id',ref->'id','work',ref->'work',
     'edition',ref->'edition','locator',ref->'locator','url',ref->'url','checked',ref->'checked','tradition',ref->'tradition'));
 END LOOP;
 IF NOT (citations @> '[{"tradition":"Sunni"},{"tradition":"Twelver Shia"}]') THEN RAISE EXCEPTION 'Comparison missing'; END IF;
 evidence_hash:=encode(sha256(convert_to(r::text,'UTF8')),'hex');
 doc:=jsonb_build_object('id',r->'id','verse',concat(r->>'surah',':',r->>'ayah'),
  'question',r->'title','claim',r#>'{guide,dossier,proposition}','method','AI comparison v1',
  'analysis',analysis,'citations',citations,'evidence',evidence_hash);
 revision:=encode(sha256(convert_to(doc::text,'UTF8')),'hex');
 SELECT document INTO last_doc FROM sirat_editions.history WHERE study=r->>'id' ORDER BY sequence DESC LIMIT 1;
 IF last_doc IS DISTINCT FROM doc THEN
   INSERT INTO sirat_editions.history(study,evidence,digest,document) VALUES(r->>'id',evidence_hash,revision,doc);
 END IF;
 RETURN revision;
END $$;
REVOKE ALL ON FUNCTION sirat_editions.publish(jsonb,jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION sirat_editions.publish(jsonb,jsonb) TO sirat_ai;

CREATE FUNCTION sirat_editions.current_notes() RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=pg_catalog AS $$
 SELECT coalesce(jsonb_agg(h.document || jsonb_build_object('digest',h.digest,'issued',h.issued) ORDER BY h.study),'[]')
 FROM jsonb_array_elements(sirat_sources.verse_study_preview(NULL,NULL,NULL)) r
 JOIN LATERAL (SELECT * FROM sirat_editions.history WHERE study=r->>'id' ORDER BY sequence DESC LIMIT 1) h
 ON h.evidence=encode(sha256(convert_to(r::text,'UTF8')),'hex')
$$;
REVOKE ALL ON FUNCTION sirat_editions.current_notes() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION sirat_editions.current_notes() TO sirat_api,sirat_public_reader;
RESET ROLE;
