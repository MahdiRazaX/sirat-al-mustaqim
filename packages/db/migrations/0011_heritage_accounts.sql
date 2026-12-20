SET LOCAL ROLE sirat_owner;
CREATE TABLE sirat_sources.heritage_accounts (
  id text PRIMARY KEY CHECK (id ~ '^[a-z0-9-]+$'),
  collection text NOT NULL CHECK (collection IN ('Letters','Manuscripts and textual transmission','Scholarly history')),
  title text NOT NULL,
  edition text NOT NULL,
  locator text NOT NULL,
  source_url text NOT NULL CHECK (source_url ~ '^https://(al-islam[.]org|www[.]birmingham[.]ac[.]uk)/'),
  checked_on date NOT NULL,
  narrative text NOT NULL,
  limits text NOT NULL,
  related_study text REFERENCES sirat_sources.verse_studies(id),
  visible_in_preview boolean NOT NULL DEFAULT false
);
REVOKE ALL ON sirat_sources.heritage_accounts FROM PUBLIC, sirat_ai, sirat_app, sirat_api, sirat_public_reader;
CREATE FUNCTION sirat_sources.heritage_preview()
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, sirat_sources AS $$
  SELECT coalesce(jsonb_agg(jsonb_build_object(
    'id',h.id,'collection',h.collection,'title',h.title,'edition',h.edition,'locator',h.locator,
    'url',h.source_url,'checked',h.checked_on,'narrative',h.narrative,'limits',h.limits,
    'related',s.id,'review','pending'
  ) ORDER BY h.collection,h.id),'[]'::jsonb)
  FROM sirat_sources.heritage_accounts h LEFT JOIN sirat_sources.verse_studies s
    ON s.id=h.related_study AND s.visible_in_preview AND s.import_id=(
      SELECT id FROM sirat_sources.quran_imports ORDER BY imported_at DESC,id DESC LIMIT 1)
  WHERE h.visible_in_preview
$$;
REVOKE ALL ON FUNCTION sirat_sources.heritage_preview() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION sirat_sources.heritage_preview() TO sirat_api;
RESET ROLE;
