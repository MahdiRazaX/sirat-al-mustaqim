SET LOCAL ROLE sirat_owner;

-- No runtime writer and no grant to publish. Superseded sets remain audit history.
CREATE TABLE sirat_core.mizan_review_bundles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  revision_id uuid NOT NULL,
  revision_hash text NOT NULL,
  evidence_hash text NOT NULL,
  methodology_version text NOT NULL,
  decision_ids uuid[] NOT NULL,
  publisher_id uuid NOT NULL REFERENCES sirat_core.principals(id),
  recorded_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  FOREIGN KEY (revision_id,revision_hash) REFERENCES sirat_core.revisions(id,content_hash)
);
ALTER TABLE sirat_core.mizan_review_bundles ENABLE ROW LEVEL SECURITY;
ALTER TABLE sirat_core.mizan_review_bundles FORCE ROW LEVEL SECURITY;
CREATE POLICY owner_internal ON sirat_core.mizan_review_bundles TO sirat_owner USING (true) WITH CHECK (true);
REVOKE ALL ON sirat_core.mizan_review_bundles FROM PUBLIC,sirat_app,sirat_api,sirat_ai,sirat_public_reader;

CREATE FUNCTION sirat_core.check_mizan_bundle() RETURNS trigger
LANGUAGE plpgsql SECURITY INVOKER SET search_path=pg_catalog,sirat_core AS $$
BEGIN
  IF NOT sirat_core.mizan_review_set_matches(NEW.revision_id,NEW.revision_hash,NEW.evidence_hash,
        NEW.methodology_version,NEW.decision_ids,NEW.publisher_id) THEN
    RAISE EXCEPTION 'Incomplete or stale Mizan review set' USING ERRCODE='55000';
  END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION sirat_core.check_mizan_bundle() FROM PUBLIC;
CREATE TRIGGER validate_mizan_bundle BEFORE INSERT ON sirat_core.mizan_review_bundles
  FOR EACH ROW EXECUTE FUNCTION sirat_core.check_mizan_bundle();
CREATE TRIGGER immutable_mizan_bundle BEFORE UPDATE OR DELETE ON sirat_core.mizan_review_bundles
  FOR EACH ROW EXECUTE FUNCTION sirat_core.deny_change();

CREATE VIEW sirat_core.current_mizan_review_bundles WITH (security_invoker=true) AS
  SELECT b.* FROM sirat_core.mizan_review_bundles b
  WHERE sirat_core.mizan_review_set_matches(b.revision_id,b.revision_hash,b.evidence_hash,
    b.methodology_version,b.decision_ids,b.publisher_id);
REVOKE ALL ON sirat_core.current_mizan_review_bundles FROM PUBLIC,sirat_app,sirat_api,sirat_ai,sirat_public_reader;
RESET ROLE;
