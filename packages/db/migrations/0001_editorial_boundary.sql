-- Actual PostgreSQL boundary for the first private editorial slice.
-- Apply using a migration administrator. Application connections must never own objects.
-- Run inside the migration runner's transaction.
DO $roles$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'sirat_owner') THEN CREATE ROLE sirat_owner NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS; END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'sirat_app') THEN CREATE ROLE sirat_app NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS; END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'sirat_api') THEN CREATE ROLE sirat_api NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS; END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'sirat_ai') THEN CREATE ROLE sirat_ai NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS; END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'sirat_public_reader') THEN CREATE ROLE sirat_public_reader NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS; END IF;
END $roles$;
GRANT sirat_app TO sirat_api, sirat_ai;
CREATE SCHEMA IF NOT EXISTS sirat_core AUTHORIZATION sirat_owner;
REVOKE ALL ON SCHEMA sirat_core FROM PUBLIC;
SET LOCAL ROLE sirat_owner;
ALTER DEFAULT PRIVILEGES IN SCHEMA sirat_core REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;
ALTER DEFAULT PRIVILEGES IN SCHEMA sirat_core REVOKE ALL ON TABLES FROM PUBLIC;

CREATE TABLE sirat_core.principals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id text UNIQUE CHECK (auth_user_id IS NULL OR length(auth_user_id) BETWEEN 1 AND 200),
  db_login name UNIQUE,
  person_id uuid NOT NULL DEFAULT gen_random_uuid(),
  actor_kind text NOT NULL CHECK (actor_kind IN ('human','ai')),
  display_name text NOT NULL CHECK (length(display_name) BETWEEN 1 AND 200),
  verified boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  CHECK (auth_user_id IS NOT NULL OR db_login IS NOT NULL)
);
CREATE TABLE sirat_core.role_grants (
  principal_id uuid NOT NULL REFERENCES sirat_core.principals(id),
  role_code text NOT NULL CHECK (role_code IN ('contributor','researcher','editor','reviewer','publisher','administrator','ai_drafter')),
  granted_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  revoked_at timestamptz,
  PRIMARY KEY (principal_id, role_code)
);
CREATE TABLE sirat_core.reviewer_qualifications (
  principal_id uuid NOT NULL REFERENCES sirat_core.principals(id),
  scope text NOT NULL CHECK (scope IN ('editorial','historical','theological')),
  evidence text NOT NULL CHECK (length(evidence) BETWEEN 1 AND 4000),
  valid_until timestamptz,
  PRIMARY KEY (principal_id, scope)
);
CREATE TABLE sirat_core.submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id uuid NOT NULL REFERENCES sirat_core.principals(id),
  submission_type text NOT NULL CHECK (submission_type IN ('new_evidence','correction','challenge','new_article')),
  title text NOT NULL CHECK (length(title) BETWEEN 1 AND 200),
  body text NOT NULL CHECK (length(body) BETWEEN 1 AND 20000),
  source_reference text NOT NULL CHECK (length(source_reference) BETWEEN 1 AND 2000),
  consent_version text NOT NULL CHECK (length(consent_version) BETWEEN 1 AND 100),
  created_at timestamptz NOT NULL DEFAULT clock_timestamp()
);
CREATE TABLE sirat_core.draft_assignments (
  submission_id uuid NOT NULL REFERENCES sirat_core.submissions(id),
  principal_id uuid NOT NULL REFERENCES sirat_core.principals(id),
  PRIMARY KEY (submission_id, principal_id)
);
CREATE TABLE sirat_core.revisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id uuid NOT NULL REFERENCES sirat_core.submissions(id),
  author_id uuid NOT NULL REFERENCES sirat_core.principals(id),
  author_person_id uuid NOT NULL,
  content jsonb NOT NULL CHECK (jsonb_typeof(content) = 'object' AND octet_length(content::text) <= 100000),
  evidence jsonb NOT NULL CHECK (jsonb_typeof(evidence) = 'array' AND jsonb_array_length(evidence) BETWEEN 1 AND 50),
  methodology_version text NOT NULL CHECK (length(methodology_version) BETWEEN 1 AND 200),
  is_synthetic boolean NOT NULL DEFAULT false,
  evidence_hash text NOT NULL CHECK (evidence_hash ~ '^[0-9a-f]{64}$'),
  content_hash text NOT NULL CHECK (content_hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  UNIQUE (id, content_hash)
);
CREATE TABLE sirat_core.revision_workflow (
  revision_id uuid PRIMARY KEY REFERENCES sirat_core.revisions(id),
  state text NOT NULL DEFAULT 'draft' CHECK (state IN ('draft','submitted','needs_changes')),
  submitted_hash text CHECK (submitted_hash IS NULL OR submitted_hash ~ '^[0-9a-f]{64}$'),
  changed_at timestamptz NOT NULL DEFAULT clock_timestamp()
);
CREATE TABLE sirat_core.review_tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  revision_id uuid NOT NULL REFERENCES sirat_core.revisions(id),
  reviewer_id uuid NOT NULL REFERENCES sirat_core.principals(id),
  assigned_by uuid NOT NULL REFERENCES sirat_core.principals(id),
  scope text NOT NULL CHECK (scope IN ('editorial','historical','theological')),
  revision_hash text NOT NULL,
  evidence_hash text NOT NULL,
  methodology_version text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  UNIQUE (revision_id, reviewer_id, scope),
  FOREIGN KEY (revision_id, revision_hash) REFERENCES sirat_core.revisions(id, content_hash)
);
CREATE TABLE sirat_core.review_decisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id uuid NOT NULL REFERENCES sirat_core.review_tasks(id),
  reviewer_id uuid NOT NULL REFERENCES sirat_core.principals(id),
  reviewer_person_id uuid NOT NULL,
  revision_hash text NOT NULL,
  evidence_hash text NOT NULL,
  methodology_version text NOT NULL,
  decision text NOT NULL CHECK (decision IN ('approve','reject','changes_required','abstain','withdraw')),
  rationale text NOT NULL CHECK (length(rationale) BETWEEN 1 AND 5000),
  limitations text NOT NULL CHECK (length(limitations) BETWEEN 1 AND 5000),
  created_at timestamptz NOT NULL DEFAULT clock_timestamp()
);
CREATE TABLE sirat_core.rights_clearances (
  edition_id text NOT NULL,
  intended_use text NOT NULL CHECK (intended_use IN ('quotation','full_text','ai_retrieval')),
  status text NOT NULL CHECK (status IN ('pending','cleared','denied','revoked')),
  decision_by uuid REFERENCES sirat_core.principals(id),
  basis text NOT NULL,
  expires_at timestamptz,
  PRIMARY KEY (edition_id, intended_use),
  CHECK (status <> 'cleared' OR decision_by IS NOT NULL)
);
CREATE TABLE sirat_core.publication_releases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  revision_id uuid NOT NULL REFERENCES sirat_core.revisions(id),
  revision_hash text NOT NULL,
  publisher_id uuid NOT NULL REFERENCES sirat_core.principals(id),
  idempotency_key text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  FOREIGN KEY (revision_id, revision_hash) REFERENCES sirat_core.revisions(id, content_hash)
);
CREATE TABLE sirat_core.public_heads (
  submission_id uuid PRIMARY KEY REFERENCES sirat_core.submissions(id),
  release_id uuid NOT NULL UNIQUE REFERENCES sirat_core.publication_releases(id),
  retracted boolean NOT NULL DEFAULT false
);
CREATE TABLE sirat_core.audit_events (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  actor_id uuid REFERENCES sirat_core.principals(id),
  action text NOT NULL,
  target_id uuid,
  occurred_at timestamptz NOT NULL DEFAULT clock_timestamp()
);

-- Runtime roles have no access to identity/grant/right/release tables.
DO $rls$ DECLARE item text; BEGIN
  FOREACH item IN ARRAY ARRAY['principals','role_grants','reviewer_qualifications','submissions','draft_assignments','revisions','revision_workflow','review_tasks','review_decisions','rights_clearances','publication_releases','public_heads','audit_events'] LOOP
    EXECUTE format('ALTER TABLE sirat_core.%I ENABLE ROW LEVEL SECURITY', item);
    EXECUTE format('ALTER TABLE sirat_core.%I FORCE ROW LEVEL SECURITY', item);
    EXECUTE format('CREATE POLICY owner_internal ON sirat_core.%I TO sirat_owner USING (true) WITH CHECK (true)', item);
  END LOOP;
END $rls$;

CREATE FUNCTION sirat_core.actor_id() RETURNS uuid LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, sirat_core AS $$
  SELECT p.id FROM sirat_core.principals p
  WHERE CASE WHEN session_user = 'sirat_api' THEN p.auth_user_id = nullif(current_setting('sirat.auth_user_id',true),'')
    ELSE p.db_login = session_user END
$$;
CREATE FUNCTION sirat_core.has_role(p_role text) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, sirat_core AS $$
  SELECT EXISTS (SELECT 1 FROM sirat_core.role_grants WHERE principal_id = sirat_core.actor_id() AND role_code = p_role AND revoked_at IS NULL)
$$;
CREATE FUNCTION sirat_core.require_human(p_roles text[]) RETURNS uuid LANGUAGE plpgsql STABLE SECURITY DEFINER
SET search_path = pg_catalog, sirat_core AS $$
DECLARE actor uuid := sirat_core.actor_id(); BEGIN
  IF NOT EXISTS (SELECT 1 FROM sirat_core.principals p WHERE p.id=actor AND p.actor_kind='human' AND p.verified)
    OR NOT EXISTS (SELECT 1 FROM sirat_core.role_grants g WHERE g.principal_id=actor AND g.role_code=ANY(p_roles) AND g.revoked_at IS NULL)
  THEN RAISE EXCEPTION 'Verified human role required' USING ERRCODE='42501'; END IF;
  RETURN actor;
END $$;
CREATE FUNCTION sirat_core.can_read_revision(p_revision uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, sirat_core AS $$
  SELECT EXISTS (SELECT 1 FROM sirat_core.revisions r JOIN sirat_core.submissions s ON s.id=r.submission_id
    WHERE r.id=p_revision AND (s.author_id=sirat_core.actor_id() OR r.author_id=sirat_core.actor_id()
      OR EXISTS (SELECT 1 FROM sirat_core.review_tasks t WHERE t.revision_id=r.id AND t.reviewer_id=sirat_core.actor_id())
      OR EXISTS (SELECT 1 FROM sirat_core.draft_assignments a WHERE a.submission_id=s.id AND a.principal_id=sirat_core.actor_id())))
$$;
CREATE POLICY own_submission ON sirat_core.submissions FOR SELECT TO sirat_app USING (author_id=sirat_core.actor_id());
CREATE POLICY assigned_revision ON sirat_core.revisions FOR SELECT TO sirat_app USING (sirat_core.can_read_revision(id));
CREATE POLICY assigned_workflow ON sirat_core.revision_workflow FOR SELECT TO sirat_app USING (sirat_core.can_read_revision(revision_id));
CREATE POLICY own_task ON sirat_core.review_tasks FOR SELECT TO sirat_app USING (reviewer_id=sirat_core.actor_id() OR assigned_by=sirat_core.actor_id());
CREATE POLICY own_decision ON sirat_core.review_decisions FOR SELECT TO sirat_app USING (reviewer_id=sirat_core.actor_id());

CREATE FUNCTION sirat_core.deny_change() RETURNS trigger LANGUAGE plpgsql SET search_path=pg_catalog,sirat_core AS $$
BEGIN RAISE EXCEPTION 'Immutable record: create a new revision or decision' USING ERRCODE='55000'; END $$;
CREATE TRIGGER immutable_revision BEFORE UPDATE OR DELETE ON sirat_core.revisions FOR EACH ROW EXECUTE FUNCTION sirat_core.deny_change();
CREATE TRIGGER immutable_review BEFORE UPDATE OR DELETE ON sirat_core.review_decisions FOR EACH ROW EXECUTE FUNCTION sirat_core.deny_change();
CREATE TRIGGER immutable_review_task BEFORE UPDATE OR DELETE ON sirat_core.review_tasks FOR EACH ROW EXECUTE FUNCTION sirat_core.deny_change();
CREATE TRIGGER append_only_audit BEFORE UPDATE OR DELETE ON sirat_core.audit_events FOR EACH ROW EXECUTE FUNCTION sirat_core.deny_change();
CREATE FUNCTION sirat_core.hash_revision() RETURNS trigger LANGUAGE plpgsql SET search_path=pg_catalog,sirat_core AS $$
BEGIN
  NEW.evidence_hash := encode(sha256(convert_to(NEW.evidence::text,'UTF8')),'hex');
  NEW.content_hash := encode(sha256(convert_to(jsonb_build_object('id',NEW.id,'submissionId',NEW.submission_id,'authorId',NEW.author_id,
    'authorPersonId',NEW.author_person_id,'content',NEW.content,'evidence',NEW.evidence,'methodologyVersion',NEW.methodology_version,'synthetic',NEW.is_synthetic)::text,'UTF8')),'hex');
  RETURN NEW;
END $$;
CREATE TRIGGER compute_revision_hash BEFORE INSERT ON sirat_core.revisions FOR EACH ROW EXECUTE FUNCTION sirat_core.hash_revision();

CREATE FUNCTION sirat_core.ensure_contributor(p_auth_user_id text,p_display_name text,p_verified boolean DEFAULT false) RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,sirat_core AS $$
DECLARE result uuid; BEGIN
  IF session_user <> 'sirat_api' THEN RAISE EXCEPTION 'Trusted authentication bridge required' USING ERRCODE='42501'; END IF;
  IF p_auth_user_id IS NULL OR length(p_auth_user_id) NOT BETWEEN 1 AND 200 OR p_display_name IS NULL OR length(trim(p_display_name)) NOT BETWEEN 1 AND 200
    OR p_verified IS NULL THEN RAISE EXCEPTION 'Invalid authenticated user' USING ERRCODE='22023'; END IF;
  INSERT INTO sirat_core.principals(auth_user_id,actor_kind,display_name,verified) VALUES(p_auth_user_id,'human',trim(p_display_name),p_verified)
    ON CONFLICT(auth_user_id) DO UPDATE SET display_name=EXCLUDED.display_name,verified=EXCLUDED.verified WHERE principals.actor_kind='human' RETURNING id INTO result;
  IF result IS NULL THEN RAISE EXCEPTION 'Identity cannot change actor kind' USING ERRCODE='42501'; END IF;
  INSERT INTO sirat_core.role_grants(principal_id,role_code) VALUES(result,'contributor') ON CONFLICT DO NOTHING;
  RETURN result;
END $$;
CREATE FUNCTION sirat_core.create_submission(p_type text,p_title text,p_body text,p_source_reference text,p_consent_version text) RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,sirat_core AS $$
DECLARE actor uuid := sirat_core.require_human(ARRAY['contributor','researcher','editor']); result uuid; BEGIN
  INSERT INTO sirat_core.submissions(author_id,submission_type,title,body,source_reference,consent_version)
    VALUES(actor,p_type,trim(p_title),trim(p_body),trim(p_source_reference),p_consent_version) RETURNING id INTO result;
  INSERT INTO sirat_core.audit_events(actor_id,action,target_id) VALUES(actor,'submission_created',result);
  RETURN result;
END $$;
CREATE FUNCTION sirat_core.read_own_submissions() RETURNS SETOF sirat_core.submissions LANGUAGE sql STABLE SECURITY DEFINER
SET search_path=pg_catalog,sirat_core AS $$ SELECT * FROM sirat_core.submissions WHERE author_id=sirat_core.actor_id() ORDER BY created_at DESC $$;
CREATE FUNCTION sirat_core.create_revision(p_submission_id uuid,p_content jsonb,p_evidence jsonb,p_methodology_version text) RETURNS sirat_core.revisions
LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,sirat_core AS $$
DECLARE actor uuid := sirat_core.actor_id(); person uuid; result sirat_core.revisions; citation jsonb; BEGIN
  IF NOT EXISTS (SELECT 1 FROM sirat_core.principals p WHERE p.id=actor AND
    ((p.actor_kind='human' AND p.verified AND (sirat_core.has_role('contributor') OR sirat_core.has_role('researcher') OR sirat_core.has_role('editor')))
      OR (p.actor_kind='ai' AND sirat_core.has_role('ai_drafter'))))
    THEN RAISE EXCEPTION 'Draft author role required' USING ERRCODE='42501'; END IF;
  IF NOT EXISTS (SELECT 1 FROM sirat_core.submissions s WHERE s.id=p_submission_id AND (s.author_id=actor OR EXISTS
    (SELECT 1 FROM sirat_core.draft_assignments a WHERE a.submission_id=s.id AND a.principal_id=actor)))
    THEN RAISE EXCEPTION 'Submission not found' USING ERRCODE='P0002'; END IF;
  IF p_content IS NULL OR jsonb_typeof(p_content)<>'object' OR p_content ?| ARRAY['role','ownerId','isApproved','approved','published','reviewerId']
    OR p_evidence IS NULL OR jsonb_typeof(p_evidence)<>'array' OR jsonb_array_length(p_evidence) NOT BETWEEN 1 AND 50
    THEN RAISE EXCEPTION 'Invalid content or evidence' USING ERRCODE='22023'; END IF;
  FOR citation IN SELECT value FROM jsonb_array_elements(p_evidence) LOOP
    IF jsonb_typeof(citation)<>'object' OR nullif(trim(citation->>'sourceId'),'') IS NULL OR nullif(trim(citation->>'editionId'),'') IS NULL
      OR nullif(trim(citation->>'locator'),'') IS NULL OR octet_length(citation::text)>10000
      THEN RAISE EXCEPTION 'Citation requires source, edition and exact locator' USING ERRCODE='22023'; END IF;
  END LOOP;
  SELECT person_id INTO person FROM sirat_core.principals WHERE id=actor;
  INSERT INTO sirat_core.revisions(submission_id,author_id,author_person_id,content,evidence,methodology_version,evidence_hash,content_hash)
    VALUES(p_submission_id,actor,person,p_content,p_evidence,p_methodology_version,'','') RETURNING * INTO result;
  INSERT INTO sirat_core.revision_workflow(revision_id) VALUES(result.id);
  INSERT INTO sirat_core.audit_events(actor_id,action,target_id) VALUES(actor,'revision_created',result.id);
  RETURN result;
END $$;
CREATE FUNCTION sirat_core.submit_for_review(p_revision_id uuid,p_expected_hash text) RETURNS sirat_core.revision_workflow
LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,sirat_core AS $$
DECLARE actor uuid := sirat_core.require_human(ARRAY['contributor','researcher','editor']); revision sirat_core.revisions; result sirat_core.revision_workflow; BEGIN
  SELECT r.* INTO revision FROM sirat_core.revisions r WHERE r.id=p_revision_id AND r.author_id=actor;
  IF NOT FOUND THEN RAISE EXCEPTION 'Revision not found' USING ERRCODE='P0002'; END IF;
  IF p_expected_hash IS DISTINCT FROM revision.content_hash THEN RAISE EXCEPTION 'Stale revision hash' USING ERRCODE='40001'; END IF;
  UPDATE sirat_core.revision_workflow SET state='submitted',submitted_hash=revision.content_hash,changed_at=clock_timestamp()
    WHERE revision_id=p_revision_id AND state='draft' RETURNING * INTO result;
  IF NOT FOUND THEN RAISE EXCEPTION 'A new immutable draft is required' USING ERRCODE='55000'; END IF;
  INSERT INTO sirat_core.audit_events(actor_id,action,target_id) VALUES(actor,'review_submitted',p_revision_id);
  RETURN result;
END $$;
CREATE FUNCTION sirat_core.assign_review(p_revision_id uuid,p_reviewer_id uuid,p_scope text) RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,sirat_core AS $$
DECLARE actor uuid := sirat_core.require_human(ARRAY['editor']); revision sirat_core.revisions; result uuid; BEGIN
  SELECT r.* INTO revision FROM sirat_core.revisions r JOIN sirat_core.revision_workflow w ON w.revision_id=r.id WHERE r.id=p_revision_id AND w.state='submitted';
  IF NOT FOUND THEN RAISE EXCEPTION 'Submitted revision required' USING ERRCODE='55000'; END IF;
  IF NOT EXISTS (SELECT 1 FROM sirat_core.principals p JOIN sirat_core.role_grants g ON g.principal_id=p.id
    JOIN sirat_core.reviewer_qualifications q ON q.principal_id=p.id AND q.scope=p_scope
    WHERE p.id=p_reviewer_id AND p.actor_kind='human' AND p.verified AND p.person_id<>revision.author_person_id
      AND g.revoked_at IS NULL AND g.role_code=CASE WHEN p_scope='editorial' THEN 'editor' ELSE 'reviewer' END AND (q.valid_until IS NULL OR q.valid_until>clock_timestamp()))
    THEN RAISE EXCEPTION 'Independent qualified human reviewer required' USING ERRCODE='42501'; END IF;
  INSERT INTO sirat_core.review_tasks(revision_id,reviewer_id,assigned_by,scope,revision_hash,evidence_hash,methodology_version)
    VALUES(revision.id,p_reviewer_id,actor,p_scope,revision.content_hash,revision.evidence_hash,revision.methodology_version) RETURNING id INTO result;
  INSERT INTO sirat_core.audit_events(actor_id,action,target_id) VALUES(actor,'review_assigned',result);
  RETURN result;
END $$;
CREATE FUNCTION sirat_core.decide_review(p_task_id uuid,p_expected_hash text,p_decision text,p_rationale text,p_limitations text) RETURNS sirat_core.review_decisions
LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,sirat_core AS $$
DECLARE actor uuid := sirat_core.require_human(ARRAY['reviewer','editor']); task sirat_core.review_tasks; revision sirat_core.revisions; result sirat_core.review_decisions; person uuid; BEGIN
  SELECT * INTO task FROM sirat_core.review_tasks WHERE id=p_task_id AND reviewer_id=actor FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Review task not found' USING ERRCODE='P0002'; END IF;
  SELECT * INTO revision FROM sirat_core.revisions WHERE id=task.revision_id;
  SELECT person_id INTO person FROM sirat_core.principals WHERE id=actor;
  IF person=revision.author_person_id THEN RAISE EXCEPTION 'Self review is forbidden' USING ERRCODE='42501'; END IF;
  IF p_expected_hash IS DISTINCT FROM revision.content_hash OR task.revision_hash<>revision.content_hash OR task.evidence_hash<>revision.evidence_hash
    OR task.methodology_version<>revision.methodology_version OR NOT EXISTS
      (SELECT 1 FROM sirat_core.revision_workflow WHERE revision_id=revision.id AND state='submitted' AND submitted_hash=revision.content_hash)
    THEN RAISE EXCEPTION 'Stale or unsubmitted snapshot' USING ERRCODE='40001'; END IF;
  IF NOT EXISTS (SELECT 1 FROM sirat_core.reviewer_qualifications WHERE principal_id=actor AND scope=task.scope AND (valid_until IS NULL OR valid_until>clock_timestamp()))
    OR NOT sirat_core.has_role(CASE WHEN task.scope='editorial' THEN 'editor' ELSE 'reviewer' END)
    THEN RAISE EXCEPTION 'Current reviewer qualification required' USING ERRCODE='42501'; END IF;
  INSERT INTO sirat_core.review_decisions(task_id,reviewer_id,reviewer_person_id,revision_hash,evidence_hash,methodology_version,decision,rationale,limitations)
    VALUES(task.id,actor,person,revision.content_hash,revision.evidence_hash,revision.methodology_version,p_decision,trim(p_rationale),trim(p_limitations)) RETURNING * INTO result;
  IF p_decision='changes_required' THEN UPDATE sirat_core.revision_workflow SET state='needs_changes',changed_at=clock_timestamp() WHERE revision_id=revision.id; END IF;
  INSERT INTO sirat_core.audit_events(actor_id,action,target_id) VALUES(actor,'review_'||p_decision,result.id);
  RETURN result;
END $$;
CREATE FUNCTION sirat_core.release_revision(p_revision_id uuid,p_expected_hash text,p_idempotency_key text) RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,sirat_core AS $$
BEGIN RAISE EXCEPTION 'Publication disabled: no reviewed release procedure or launch activation is installed' USING ERRCODE='55000'; END $$;
CREATE FUNCTION sirat_core.read_public_records() RETURNS TABLE(id uuid,title text,content jsonb,revision_hash text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=pg_catalog,sirat_core AS $$
  -- No release writer exists. Extra projection gates protect against invalid owner test data.
  SELECT r.id,r.content->>'title',r.content,r.content_hash FROM sirat_core.public_heads h
    JOIN sirat_core.publication_releases rel ON rel.id=h.release_id
    JOIN sirat_core.revisions r ON r.id=rel.revision_id AND r.submission_id=h.submission_id AND r.content_hash=rel.revision_hash
    JOIN sirat_core.principals p ON p.id=rel.publisher_id
  WHERE NOT h.retracted AND NOT r.is_synthetic AND p.actor_kind='human' AND p.verified
    AND EXISTS (SELECT 1 FROM sirat_core.role_grants g WHERE g.principal_id=p.id AND g.role_code='publisher' AND g.revoked_at IS NULL)
    AND NOT EXISTS (SELECT 1 FROM jsonb_array_elements(r.evidence) e WHERE NOT EXISTS
      (SELECT 1 FROM sirat_core.rights_clearances rc WHERE rc.edition_id=e->>'editionId' AND rc.intended_use='quotation' AND rc.status='cleared' AND (rc.expires_at IS NULL OR rc.expires_at>clock_timestamp())))
$$;

REVOKE ALL ON ALL TABLES IN SCHEMA sirat_core FROM PUBLIC, sirat_app, sirat_api, sirat_ai, sirat_public_reader;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA sirat_core FROM PUBLIC, sirat_app, sirat_api, sirat_ai, sirat_public_reader;
REVOKE EXECUTE ON ALL FUNCTIONS IN SCHEMA sirat_core FROM PUBLIC;
GRANT USAGE ON SCHEMA sirat_core TO sirat_app,sirat_public_reader;
GRANT SELECT ON sirat_core.submissions,sirat_core.revisions,sirat_core.revision_workflow,sirat_core.review_tasks,sirat_core.review_decisions TO sirat_app;
GRANT EXECUTE ON FUNCTION sirat_core.actor_id(),sirat_core.has_role(text),sirat_core.can_read_revision(uuid),
  sirat_core.create_submission(text,text,text,text,text),sirat_core.read_own_submissions(),sirat_core.create_revision(uuid,jsonb,jsonb,text) TO sirat_app;
GRANT EXECUTE ON FUNCTION sirat_core.submit_for_review(uuid,text),sirat_core.assign_review(uuid,uuid,text),
  sirat_core.decide_review(uuid,text,text,text,text),sirat_core.release_revision(uuid,text,text) TO sirat_app;
GRANT EXECUTE ON FUNCTION sirat_core.ensure_contributor(text,text,boolean) TO sirat_api;
GRANT EXECUTE ON FUNCTION sirat_core.read_public_records() TO sirat_app,sirat_public_reader;
RESET ROLE;
