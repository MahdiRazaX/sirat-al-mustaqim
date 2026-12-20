-- sirat_api and sirat_ai inherit sirat_app. Keep sensitive conflict reports
-- behind an independent role that is not granted to either shared service.
DO $role$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname='sirat_review_officer') THEN
    CREATE ROLE sirat_review_officer NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
  END IF;
END $role$;
SET LOCAL ROLE sirat_owner;
REVOKE EXECUTE ON FUNCTION sirat_core.recuse_reviewer(uuid,text,text) FROM sirat_app;
GRANT EXECUTE ON FUNCTION sirat_core.recuse_reviewer(uuid,text,text) TO sirat_review_officer;
DO $verify$ BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_roles WHERE rolname IN ('sirat_app','sirat_api','sirat_ai','sirat_public_reader')
      AND has_function_privilege(rolname,'sirat_core.recuse_reviewer(uuid,text,text)','EXECUTE')
  ) THEN RAISE EXCEPTION 'Unexpected service access to conflict reports'; END IF;
END $verify$;
RESET ROLE;
