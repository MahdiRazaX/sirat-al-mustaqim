SET LOCAL ROLE sirat_owner;

-- Diagnostic only. A complete set of signatures cannot authorize publication.
CREATE FUNCTION sirat_core.mizan_review_set_matches(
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
      AND pub.person_id NOT IN (r.author_person_id,submitter.person_id)
  ), latest AS (
    -- decide_review locks each task before appending a decision and audit event.
    -- Select the newest event BEFORE testing for approval, including withdrawal.
    SELECT DISTINCT ON (t.id) t.id AS task,t.scope,d.id,d.decision,d.reviewer_person_id AS person,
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
    WHERE l.id=ANY(p_decisions) AND l.bound AND l.decision='approve'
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
    AND NOT EXISTS (SELECT 1 FROM latest WHERE decision IS NULL OR NOT bound
      OR decision IN ('reject','changes_required')),false)
$$;
REVOKE ALL ON FUNCTION sirat_core.mizan_review_set_matches(uuid,text,text,text,uuid[],uuid)
  FROM PUBLIC,sirat_app,sirat_api,sirat_ai,sirat_public_reader;
RESET ROLE;
