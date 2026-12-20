SET LOCAL ROLE sirat_owner;
CREATE TABLE sirat_core.review_recusals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id uuid NOT NULL REFERENCES sirat_core.submissions(id),
  person_id uuid NOT NULL,
  task_id uuid NOT NULL REFERENCES sirat_core.review_tasks(id),
  recorded_by uuid NOT NULL REFERENCES sirat_core.principals(id),
  category text NOT NULL CHECK (category IN ('authorship','funding','affiliation','prior_dispute','other')),
  reason text NOT NULL CHECK (length(btrim(reason)) BETWEEN 1 AND 2000),
  recorded_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  UNIQUE(submission_id,person_id)
);
ALTER TABLE sirat_core.review_recusals ENABLE ROW LEVEL SECURITY;
ALTER TABLE sirat_core.review_recusals FORCE ROW LEVEL SECURITY;
CREATE POLICY owner_internal ON sirat_core.review_recusals TO sirat_owner USING (true) WITH CHECK (true);
REVOKE ALL ON sirat_core.review_recusals FROM PUBLIC,sirat_app,sirat_api,sirat_ai,sirat_public_reader;
CREATE TRIGGER immutable_recusal BEFORE UPDATE OR DELETE ON sirat_core.review_recusals
  FOR EACH ROW EXECUTE FUNCTION sirat_core.deny_change();

CREATE FUNCTION sirat_core.recuse_reviewer(p_task uuid,p_category text,p_reason text) RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,sirat_core AS $$
DECLARE actor uuid := sirat_core.require_human(ARRAY['editor','reviewer']);
  subject_person uuid; submission uuid; result uuid;
BEGIN
  SELECT p.person_id,r.submission_id INTO subject_person,submission
  FROM sirat_core.review_tasks t
  JOIN sirat_core.revisions r ON r.id=t.revision_id
  JOIN sirat_core.principals p ON p.id=t.reviewer_id
  WHERE t.id=p_task AND (t.reviewer_id=actor OR (t.assigned_by=actor AND sirat_core.has_role('editor')))
  FOR UPDATE OF t;
  IF NOT FOUND THEN RAISE EXCEPTION 'Assigned review required' USING ERRCODE='42501'; END IF;
  PERFORM 1 FROM sirat_core.submissions WHERE id=submission FOR UPDATE;
  INSERT INTO sirat_core.review_recusals(submission_id,person_id,task_id,recorded_by,category,reason)
    VALUES(submission,subject_person,p_task,actor,p_category,btrim(p_reason)) RETURNING id INTO result;
  INSERT INTO sirat_core.audit_events(actor_id,action,target_id) VALUES(actor,'review_recusal',result);
  RETURN result;
END $$;
REVOKE ALL ON FUNCTION sirat_core.recuse_reviewer(uuid,text,text) FROM PUBLIC,sirat_api,sirat_ai,sirat_public_reader;
GRANT EXECUTE ON FUNCTION sirat_core.recuse_reviewer(uuid,text,text) TO sirat_app;

CREATE FUNCTION sirat_core.guard_recused_review() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,sirat_core AS $$
DECLARE revision uuid; submission uuid;
BEGIN
  IF TG_TABLE_NAME='review_tasks' THEN
    revision:=NEW.revision_id;
  ELSE
    IF NEW.decision='withdraw' THEN RETURN NEW; END IF;
    SELECT revision_id INTO revision FROM sirat_core.review_tasks WHERE id=NEW.task_id;
  END IF;
  SELECT s.id INTO submission FROM sirat_core.revisions r JOIN sirat_core.submissions s ON s.id=r.submission_id
    WHERE r.id=revision FOR UPDATE OF s;
  IF EXISTS (SELECT 1 FROM sirat_core.review_recusals c JOIN sirat_core.principals p ON p.person_id=c.person_id
    WHERE c.submission_id=submission AND p.id=NEW.reviewer_id)
    THEN RAISE EXCEPTION 'Reviewer recused' USING ERRCODE='42501'; END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION sirat_core.guard_recused_review() FROM PUBLIC;
CREATE TRIGGER guard_recused_assignment BEFORE INSERT ON sirat_core.review_tasks
  FOR EACH ROW EXECUTE FUNCTION sirat_core.guard_recused_review();
CREATE TRIGGER guard_recused_decision BEFORE INSERT ON sirat_core.review_decisions
  FOR EACH ROW EXECUTE FUNCTION sirat_core.guard_recused_review();

CREATE OR REPLACE FUNCTION sirat_core.can_read_revision(p_revision uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, sirat_core AS $$
  SELECT EXISTS (SELECT 1 FROM sirat_core.revisions r JOIN sirat_core.submissions s ON s.id=r.submission_id
    WHERE r.id=p_revision AND (s.author_id=sirat_core.actor_id() OR r.author_id=sirat_core.actor_id()
      OR EXISTS (SELECT 1 FROM sirat_core.review_tasks t WHERE t.revision_id=r.id AND t.reviewer_id=sirat_core.actor_id()
        AND NOT EXISTS (SELECT 1 FROM sirat_core.review_recusals c JOIN sirat_core.principals p ON p.person_id=c.person_id
          WHERE c.submission_id=s.id AND p.id=t.reviewer_id))
      OR EXISTS (SELECT 1 FROM sirat_core.draft_assignments a WHERE a.submission_id=s.id AND a.principal_id=sirat_core.actor_id())))
$$;

CREATE OR REPLACE FUNCTION sirat_core.mizan_review_set_matches(
  p_revision uuid, p_hash text, p_evidence text, p_method text,
  p_decisions uuid[], p_publisher uuid
) RETURNS boolean LANGUAGE sql STABLE SECURITY INVOKER
SET search_path=pg_catalog,sirat_core AS $$
  WITH snapshot AS (
    SELECT r.*,pub.person_id AS publisher_person,submitter.person_id AS submitter_person
    FROM sirat_core.revisions r
    JOIN sirat_core.revision_workflow w ON w.revision_id=r.id
    JOIN sirat_core.submissions sub ON sub.id=r.submission_id
    JOIN sirat_core.principals submitter ON submitter.id=sub.author_id
    JOIN sirat_core.principals pub ON pub.id=p_publisher
    JOIN sirat_core.role_grants g ON g.principal_id=pub.id AND g.role_code='publisher'
    WHERE r.id=p_revision AND r.content_hash=p_hash AND r.evidence_hash=p_evidence
      AND r.methodology_version=p_method AND NOT r.is_synthetic
      AND w.state='submitted' AND w.submitted_hash=r.content_hash
      AND pub.actor_kind='human' AND pub.verified AND g.revoked_at IS NULL
      AND NOT EXISTS (SELECT 1 FROM sirat_core.review_recusals c WHERE c.submission_id=r.submission_id AND c.person_id=pub.person_id)
      AND pub.person_id NOT IN (r.author_person_id,submitter.person_id)
  ), latest AS (
    -- decide_review locks each task before appending a decision and audit event.
    -- Select the newest event BEFORE testing for approval, including withdrawal.
    SELECT DISTINCT ON (t.id) t.id AS task,t.scope,EXISTS (SELECT 1 FROM sirat_core.review_recusals c JOIN sirat_core.principals who ON who.person_id=c.person_id
        WHERE c.submission_id=r.submission_id AND who.id=t.reviewer_id) AS recused,d.id,d.decision,d.reviewer_person_id AS person,
      d.reviewer_id,d.rationale,d.limitations,
      (a.id IS NOT NULL AND d.reviewer_id=t.reviewer_id AND d.revision_hash=r.content_hash
       AND d.evidence_hash=r.evidence_hash AND d.methodology_version=r.methodology_version
       AND t.revision_hash=r.content_hash AND t.evidence_hash=r.evidence_hash
       AND t.methodology_version=r.methodology_version) AS bound
    FROM snapshot r JOIN sirat_core.review_tasks t ON t.revision_id=r.id
    LEFT JOIN sirat_core.review_decisions d ON d.task_id=t.id
    LEFT JOIN sirat_core.audit_events a ON a.target_id=d.id AND a.actor_id=d.reviewer_id
      AND a.action='review_'||d.decision
    ORDER BY t.id,a.id DESC NULLS FIRST
  ), eligible AS (
    SELECT l.id,l.scope,l.person
    FROM latest l CROSS JOIN snapshot r
    JOIN sirat_core.principals p ON p.id=l.reviewer_id
    JOIN sirat_core.role_grants g ON g.principal_id=p.id AND g.revoked_at IS NULL
    JOIN sirat_core.reviewer_qualifications q ON q.principal_id=p.id
    WHERE NOT l.recused AND l.id=ANY(p_decisions) AND l.bound AND l.decision='approve'
      AND p.person_id=l.person AND p.verified AND p.actor_kind='human'
      AND l.person NOT IN (r.author_person_id,r.submitter_person,r.publisher_person)
      AND g.role_code=CASE WHEN l.scope='editorial' THEN 'editor' ELSE 'reviewer' END
      AND q.scope=l.scope AND (q.valid_until IS NULL OR q.valid_until>statement_timestamp())
      AND btrim(l.rationale)<>'' AND btrim(l.limitations)<>'' AND btrim(q.evidence)<>''
  )
  SELECT coalesce(cardinality(p_decisions)=3
    AND (SELECT count(DISTINCT person) FROM eligible)=3
    AND (SELECT count(*) FROM eligible WHERE scope='editorial')=1
    AND (SELECT count(*) FROM eligible WHERE scope='theological')=2
    AND NOT EXISTS (SELECT 1 FROM latest WHERE (decision IS NULL AND NOT recused) OR (decision IS NOT NULL AND NOT bound)
      OR decision IN ('reject','changes_required')),false)
$$;
REVOKE ALL ON FUNCTION sirat_core.mizan_review_set_matches(uuid,text,text,text,uuid[],uuid)
  FROM PUBLIC,sirat_app,sirat_api,sirat_ai,sirat_public_reader;
RESET ROLE;
