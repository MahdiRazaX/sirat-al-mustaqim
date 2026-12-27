-- Apply only to the dedicated community database. The owner role is never deployed.
CREATE SCHEMA community;
REVOKE ALL ON SCHEMA community FROM PUBLIC;
GRANT USAGE ON SCHEMA community TO sirat_intake;
SET LOCAL search_path TO community,pg_catalog;
CREATE TABLE invitations (
 digest text PRIMARY KEY, role text NOT NULL CHECK(role IN ('editor','historian','publisher')),
 expires timestamptz NOT NULL, claimed uuid UNIQUE
);
CREATE TABLE members (
 id uuid PRIMARY KEY, role text NOT NULL CHECK(role IN ('contributor','editor','historian','publisher')),
 credential text NOT NULL UNIQUE, key_data bytea NOT NULL UNIQUE, counter bigint NOT NULL CHECK(counter>=0),
 created timestamptz NOT NULL DEFAULT now(), disabled boolean NOT NULL DEFAULT false
);
ALTER TABLE invitations ADD FOREIGN KEY(claimed) REFERENCES members(id);
CREATE TABLE challenges (
 token text PRIMARY KEY, challenge text NOT NULL UNIQUE, member_id uuid,
 invitation text, expires timestamptz NOT NULL DEFAULT now()+interval '4 minutes'
);
CREATE TABLE sessions (
 token text PRIMARY KEY, member_id uuid NOT NULL REFERENCES members(id),
 expires timestamptz NOT NULL DEFAULT now()+interval '8 hours'
);
CREATE TABLE limits (bucket text PRIMARY KEY, count integer NOT NULL DEFAULT 1, expires timestamptz NOT NULL);
CREATE TABLE submissions (
 id uuid PRIMARY KEY, author_id uuid NOT NULL REFERENCES members(id), request_id uuid NOT NULL,
 doc jsonb NOT NULL, mime text, attachment bytea,
 evidence text NOT NULL CHECK(length(evidence)=64), digest text NOT NULL CHECK(length(digest)=64),
 method text NOT NULL CHECK(method='community-1'), rights text NOT NULL CHECK(rights='CC BY 4.0'),
 created timestamptz NOT NULL DEFAULT now(), changed timestamptz NOT NULL DEFAULT now(),
 ai_state text NOT NULL DEFAULT 'waiting' CHECK(ai_state IN ('waiting','failed','complete')),
 finding jsonb, lease uuid NOT NULL,
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected','revise','published','withdrawn')),
 reason text, published timestamptz,
 UNIQUE(author_id,request_id), UNIQUE(author_id,evidence),
 CHECK(doc->>'kind' IN ('story','source') AND doc?'kind' AND doc?'study'),
 CHECK((attachment IS NULL AND mime IS NULL) OR
       (attachment IS NOT NULL AND octet_length(attachment) BETWEEN 1 AND 2000000 AND mime IS NOT NULL AND mime IN ('application/pdf','image/jpeg','image/png'))),
 CHECK((ai_state='complete')=(finding IS NOT NULL))
);
CREATE INDEX inbox_age ON submissions(status,created DESC);
CREATE INDEX contributor_history ON submissions(author_id,created DESC);
CREATE INDEX study_releases ON submissions((doc->>'study'),published DESC) WHERE published IS NOT NULL;
CREATE TABLE decisions (
 entry bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, item uuid NOT NULL REFERENCES submissions(id),
 actor uuid NOT NULL REFERENCES members(id), role text NOT NULL, digest text NOT NULL, method text NOT NULL, evidence text NOT NULL,
 action text NOT NULL CHECK(action IN ('approve','reject','revise','publish','withdraw','retry')),
 reason text NOT NULL CHECK(length(reason) BETWEEN 12 AND 1000), created timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX one_review_per_role ON decisions(item,role) WHERE action='approve';
CREATE UNIQUE INDEX independent_reviews ON decisions(item,actor) WHERE action='approve';
CREATE INDEX decisions_item ON decisions(item,entry);

CREATE FUNCTION register(uid uuid, cred text, pub bytea, ctr bigint, invitation text) RETURNS void
 LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,community AS $$
 DECLARE r text:='contributor';
 BEGIN
  IF invitation IS NOT NULL THEN
    SELECT role INTO STRICT r FROM invitations WHERE digest=invitation AND claimed IS NULL AND expires>now() FOR UPDATE;
  END IF;
  INSERT INTO members(id,role,credential,key_data,counter) VALUES(uid,r,cred,pub,ctr);
  IF invitation IS NOT NULL THEN UPDATE invitations SET claimed=uid WHERE digest=invitation; END IF;
 END $$;

-- Only a successful first screening can bind the immutable evidence to a review digest.
CREATE FUNCTION screen(target uuid, ticket uuid, result jsonb, revision text) RETURNS void
 LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,community AS $$
 BEGIN
  UPDATE submissions SET finding=result, digest=revision,
    ai_state=CASE WHEN result IS NULL THEN 'failed' ELSE 'complete' END, changed=now()
    WHERE id=target AND ai_state='waiting' AND lease=ticket AND status='pending';
  IF NOT FOUND THEN RAISE EXCEPTION 'stale verification' USING ERRCODE='40001'; END IF;
 END $$;

CREATE FUNCTION decide(session_hash text, target uuid, revision text, choice text, note text, ticket uuid)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,community AS $$
 DECLARE person members%ROWTYPE; itemrow submissions%ROWTYPE; next_state text;
 BEGIN
  SELECT m.* INTO STRICT person FROM members m JOIN sessions s ON s.member_id=m.id
    WHERE s.token=session_hash AND s.expires>now() AND NOT m.disabled AND m.role<>'contributor' FOR SHARE OF m,s;
  SELECT * INTO STRICT itemrow FROM submissions WHERE id=target FOR UPDATE;
  IF person.id=itemrow.author_id THEN RAISE EXCEPTION 'self decision' USING ERRCODE='42501'; END IF;
  IF revision IS DISTINCT FROM itemrow.digest THEN RAISE EXCEPTION 'stale evidence' USING ERRCODE='40001'; END IF;
  IF choice='retry' AND itemrow.status='pending' AND (itemrow.ai_state='failed' OR
      (itemrow.ai_state='waiting' AND itemrow.changed<now()-interval '2 minutes')) THEN
    UPDATE submissions SET lease=ticket,ai_state='waiting',changed=now() WHERE id=target;
  ELSIF choice='withdraw' AND itemrow.status='published' AND person.role='publisher' THEN
    UPDATE submissions SET status='withdrawn',reason=note,changed=now() WHERE id=target;
  ELSIF choice='publish' AND itemrow.status='approved' AND person.role='publisher' AND itemrow.ai_state='complete'
      AND NOT EXISTS(SELECT FROM decisions WHERE item=target AND action='approve' AND actor=person.id)
      AND EXISTS(SELECT FROM decisions WHERE item=target AND action='approve' AND digest=revision AND role='editor')
      AND (itemrow.doc->>'kind'='source' OR EXISTS(SELECT FROM decisions WHERE item=target AND action='approve' AND digest=revision AND role='historian')) THEN
    UPDATE submissions SET status='published',published=now(),changed=now() WHERE id=target;
  ELSIF choice IN ('approve','reject','revise') AND itemrow.status='pending'
      AND (person.role='editor' OR (person.role='historian' AND itemrow.doc->>'kind'='story'))
      AND NOT EXISTS(SELECT FROM decisions WHERE item=target AND action='approve' AND role=person.role)
      AND (choice<>'approve' OR itemrow.ai_state='complete') THEN
    next_state:=CASE WHEN choice='reject' THEN 'rejected' WHEN choice='revise' THEN 'revise'
     WHEN itemrow.doc->>'kind'='source' OR EXISTS(SELECT FROM decisions WHERE item=target AND action='approve'
       AND digest=revision AND role<>person.role AND actor<>person.id) THEN 'approved' ELSE 'pending' END;
    UPDATE submissions SET status=next_state,reason=CASE WHEN choice<>'approve' THEN note END,changed=now() WHERE id=target;
  ELSE RAISE EXCEPTION 'invalid transition' USING ERRCODE='42501'; END IF;
  INSERT INTO decisions(item,actor,role,digest,method,evidence,action,reason)
   VALUES(target,person.id,person.role,revision,itemrow.method,itemrow.evidence,choice,note);
 END $$;

-- Explicit public projection. A withdrawal keeps the release id and public reason only.
CREATE VIEW releases WITH (security_barrier=true) AS
 SELECT id,doc->>'study' AS study,published,status='withdrawn' AS withdrawn,
 CASE WHEN status='withdrawn' THEN reason END AS reason,
 CASE WHEN status='published' THEN jsonb_build_object('kind',doc->>'kind','claim',doc->>'claim','objection',doc->>'objection',
   'title',doc->>'title','author',doc->>'author','edition',doc->>'edition','locator',doc->>'locator','url',doc->>'url')
 ELSE '{}'::jsonb END AS content FROM submissions WHERE status IN ('published','withdrawn');

REVOKE ALL ON ALL FUNCTIONS IN SCHEMA community FROM PUBLIC;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA community TO sirat_intake;
GRANT SELECT,INSERT,DELETE ON challenges,sessions TO sirat_intake;
GRANT SELECT,INSERT,UPDATE,DELETE ON limits TO sirat_intake;
GRANT SELECT,UPDATE(counter) ON members TO sirat_intake;
GRANT INSERT(id,author_id,request_id,doc,mime,attachment,evidence,digest,method,rights,lease), SELECT ON submissions TO sirat_intake;
GRANT SELECT ON decisions,releases TO sirat_intake;
