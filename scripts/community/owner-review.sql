-- Community 2. Preserve past staff identities, reviews, and immutable publications.
-- Also safe on an installation still serving the previous reader during a rollout.
SET LOCAL search_path TO community,pg_catalog;
ALTER TABLE submissions DROP CONSTRAINT IF EXISTS submissions_method_check;
ALTER TABLE submissions ADD CONSTRAINT submissions_method_check CHECK(method IN ('community-1','community-2','research-1'));

CREATE OR REPLACE FUNCTION register(uid uuid, cred text, pub bytea, ctr bigint, invitation text) RETURNS void
 LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,community AS $$
 DECLARE r text:='contributor';
 BEGIN
  IF invitation IS NOT NULL THEN
    SELECT role INTO STRICT r FROM invitations WHERE digest=invitation AND role='publisher'
     AND claimed IS NULL AND expires>now() FOR UPDATE;
  END IF;
  INSERT INTO members(id,role,credential,key_data,counter) VALUES(uid,r,cred,pub,ctr);
  IF invitation IS NOT NULL THEN UPDATE invitations SET claimed=uid WHERE digest=invitation; END IF;
 END $$;

CREATE OR REPLACE FUNCTION reviewed(kind text, f jsonb) RETURNS boolean
 LANGUAGE sql IMMUTABLE SET search_path=pg_catalog AS $$
  SELECT coalesce(f->'version'='2'::jsonb AND f->>'verdict' IN ('supported','uncertain','conflict')
    AND length(trim(f->>'summary'))>0 AND length(trim(f->>'model'))>0
    AND jsonb_typeof(f->'checks')='array' AND jsonb_typeof(f->'concerns')='array'
    AND (kind='source' OR (kind='story' AND f->'historian'->>'verdict' IN ('supported','uncertain','conflict')
      AND length(trim(f->'historian'->>'summary'))>0 AND jsonb_typeof(f->'historian'->'concerns')='array')),false)
 $$;
REVOKE EXECUTE ON FUNCTION reviewed(text,jsonb) FROM PUBLIC;

CREATE OR REPLACE FUNCTION decide(session_hash text, target uuid, revision text, choice text, note text, ticket uuid)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,community AS $$
 DECLARE person members%ROWTYPE; itemrow submissions%ROWTYPE; complete boolean;
 BEGIN
  SELECT m.* INTO STRICT person FROM members m JOIN sessions s ON s.member_id=m.id
    WHERE s.token=session_hash AND s.expires>now() AND NOT m.disabled AND m.role='publisher' FOR SHARE OF m,s;
  SELECT * INTO STRICT itemrow FROM submissions WHERE id=target FOR UPDATE;
  IF person.id=itemrow.author_id THEN RAISE EXCEPTION 'self decision' USING ERRCODE='42501'; END IF;
  IF revision IS DISTINCT FROM itemrow.digest THEN RAISE EXCEPTION 'stale evidence' USING ERRCODE='40001'; END IF;
  complete:=itemrow.ai_state='complete' AND reviewed(itemrow.doc->>'kind',itemrow.finding);
  IF choice='retry' AND itemrow.status IN ('pending','approved') AND NOT complete AND
      (itemrow.ai_state<>'waiting' OR itemrow.changed<now()-interval '2 minutes') THEN
    UPDATE submissions SET lease=ticket,finding=NULL,status='pending',ai_state='waiting',changed=now(),
      digest=encode(sha256(convert_to('["'||itemrow.evidence||'",null]','UTF8')),'hex') WHERE id=target;
  ELSIF choice='withdraw' AND itemrow.status='published' THEN
    UPDATE submissions SET status='withdrawn',reason=note,changed=now() WHERE id=target;
  ELSIF choice='publish' AND itemrow.status='pending' AND complete THEN
    -- The sole publisher's confirmation and this exact revision become public atomically.
    UPDATE submissions SET status='published',published=now(),changed=now() WHERE id=target;
  ELSIF choice IN ('reject','revise') AND itemrow.status IN ('pending','approved') THEN
    UPDATE submissions SET status=CASE WHEN choice='reject' THEN 'rejected' ELSE 'revise' END,
       reason=note,changed=now() WHERE id=target;
  ELSE RAISE EXCEPTION 'invalid transition' USING ERRCODE='42501'; END IF;
  INSERT INTO decisions(item,actor,role,digest,method,evidence,action,reason)
   VALUES(target,person.id,person.role,revision,itemrow.method,itemrow.evidence,choice,note);
 END $$;
