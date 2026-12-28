-- A non-interactive attribution identity. It cannot sign in or authorize anything.
SET LOCAL search_path TO community,pg_catalog;
ALTER TABLE members DROP CONSTRAINT IF EXISTS members_role_check;
ALTER TABLE members ADD CONSTRAINT members_role_check CHECK (
 role IN ('contributor','editor','historian','publisher','research')
 AND (role='research')=(id='ad56f383-573a-4165-97c7-f243259ec7af')
 AND (role<>'research' OR disabled)
);
INSERT INTO members (id,role,credential,key_data,counter,disabled)
VALUES ('ad56f383-573a-4165-97c7-f243259ec7af','research','research-no-sign-in',decode('00','hex'),0,true)
ON CONFLICT (id) DO NOTHING;
ALTER TABLE submissions DROP CONSTRAINT IF EXISTS submissions_research_check;
ALTER TABLE submissions ADD CONSTRAINT submissions_research_check CHECK (
 (method='research-1')=(author_id='ad56f383-573a-4165-97c7-f243259ec7af')
 AND (method='research-1')=(doc ? 'research')
 AND (method<>'research-1' OR coalesce(
   attachment IS NULL AND jsonb_typeof(doc->'research')='object'
   AND doc->'research'->>'category' IN ('study','conflict','history','source','correction')
   AND (doc->'research'->>'category'='history')=(doc->>'kind'='story')
   AND length(trim(doc->'research'->>'model')) BETWEEN 1 AND 80
   AND length(trim(doc->>'excerpt')) BETWEEN 12 AND 6000, false))
);
-- An existing proposal can be revised by creating a new immutable submission
-- after an owner request. A repeated upload cannot duplicate a live note.
CREATE UNIQUE INDEX IF NOT EXISTS research_pair
 ON submissions ((doc->>'study'),(doc->>'url'),(doc->>'locator'))
 WHERE method='research-1' AND status IN ('pending','published','approved');

-- Project only the two public attribution fields, never private research material.
CREATE OR REPLACE VIEW releases WITH (security_barrier=true) AS
 SELECT id,doc->>'study' AS study,published,status='withdrawn' AS withdrawn,
 CASE WHEN status='withdrawn' THEN reason END AS reason,
 CASE WHEN status='published' THEN jsonb_build_object('kind',doc->>'kind','claim',doc->>'claim','objection',doc->>'objection',
   'title',doc->>'title','author',doc->>'author','edition',doc->>'edition','locator',doc->>'locator','url',doc->>'url')
  || CASE WHEN method='research-1' THEN jsonb_build_object('research',jsonb_build_object(
    'model',doc->'research'->>'model','category',doc->'research'->>'category')) ELSE '{}'::jsonb END
 ELSE '{}'::jsonb END AS content FROM submissions WHERE status IN ('published','withdrawn');

-- Recheck only an identical operator draft with a failed initial check. No
-- publisher action, author, text, evidence or prior successful finding can change.
CREATE OR REPLACE FUNCTION retry_proposal(expected text,ticket uuid)
 RETURNS uuid LANGUAGE sql SECURITY DEFINER SET search_path=pg_catalog,community AS $$
  UPDATE submissions s SET ai_state='waiting',lease=ticket,changed=now()
   WHERE s.method='research-1' AND s.status='pending' AND s.ai_state='failed'
    AND s.finding IS NULL AND s.evidence=expected AND NOT EXISTS
      (SELECT 1 FROM decisions d WHERE d.item=s.id)
   RETURNING s.id
 $$;
REVOKE EXECUTE ON FUNCTION retry_proposal(text,uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION retry_proposal(text,uuid) TO sirat_intake;
