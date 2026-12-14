-- A new draft invalidates prior submitted revisions for the same contribution.
SET LOCAL ROLE sirat_owner;
ALTER TABLE sirat_core.revision_workflow DROP CONSTRAINT revision_workflow_state_check;
ALTER TABLE sirat_core.revision_workflow ADD CONSTRAINT revision_workflow_state_check CHECK (state IN ('draft','submitted','needs_changes','superseded'));
CREATE FUNCTION sirat_core.serialize_revision() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER
SET search_path=pg_catalog,sirat_core AS $$
BEGIN
  PERFORM 1 FROM sirat_core.submissions WHERE id=NEW.submission_id FOR UPDATE;
  UPDATE sirat_core.revision_workflow w SET state='superseded',changed_at=clock_timestamp()
    FROM sirat_core.revisions r WHERE w.revision_id=r.id AND r.submission_id=NEW.submission_id AND w.state<>'superseded';
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION sirat_core.serialize_revision() FROM PUBLIC;
CREATE TRIGGER serialize_new_revision BEFORE INSERT ON sirat_core.revisions FOR EACH ROW EXECUTE FUNCTION sirat_core.serialize_revision();
RESET ROLE;
