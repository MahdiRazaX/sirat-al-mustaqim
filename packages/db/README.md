# Private PostgreSQL editorial boundary

This is an actual migration, separate from the original logical reference SQL. It creates PostgreSQL roles, forced row policies, protected identity/grant tables, private submissions, immutable revisions, assigned independent review and append-only audit. All publication calls fail. No canonical text import or production release writer is installed.

Run `DATABASE_URL` through the environment to `node scripts/db-migrate.mjs` using a dedicated migration administrator. The runner applies checksum-tracked migrations in transactions. The app must use `sirat_api`, never the administrator or `sirat_owner`. Roles initially have `NOLOGIN`; an administrator must configure the required runtime login/password through a trusted setup channel. Secrets do not belong in Git, shell arguments, output or client bundles.

## Authentication bridge

The trusted server authenticates a real session before opening a transaction on its exclusive `sirat_api` connection. It calls `SELECT set_config('sirat.auth_user_id', $1, true)` with the authenticated subject, then calls domain functions in the same transaction. The subject must never come from a browser request body. No browser or AI worker receives this database credential.

`ensure_contributor(auth_user_id, display_name, verified)` is callable only as the actual `sirat_api` session user. The server supplies the verified flag from trusted authentication state. It creates a human contributor only; it cannot grant editor/reviewer/publisher roles or control `person_id`. Existing revoked grants are not re-enabled. Owner-managed person links prevent separately granted accounts belonging to the same author from reviewing that author's revision.

Every non-API connection resolves its principal solely from `session_user`; setting `sirat.auth_user_id` has no effect. AI principals need an explicit `ai_drafter` grant and per-submission draft assignment, and cannot submit human review or publish. The shared API role necessarily trusts server authentication: this migration does not independently verify a web session or replace an authentication provider.

## SQL contract

- `create_submission(type,title,body,source_reference,consent_version)` returns a UUID; verified contributors only.
- `read_own_submissions()` returns the authenticated principal's submissions.
- `create_revision(submission_id,content_json,evidence_json,methodology_version)` returns a revision row with database-computed SHA-256 hashes. Evidence is an array of objects containing `sourceId`, `editionId` and `locator`. Only the submission author or an explicitly assigned drafter can create a revision.
- `submit_for_review(revision_id,expected_hash)` returns workflow state; author must be a verified human.
- `assign_review(revision_id,reviewer_id,scope)` requires an editor and currently qualified independent human reviewer. Scope is `editorial`, `historical` or `theological`.
- `decide_review(task_id,expected_hash,decision,rationale,limitations)` returns an append-only decision bound to exact revision/evidence/methodology snapshots. The assigned reviewer must have a current qualification and cannot share the author's `person_id`.
- `release_revision(...)` always fails; `read_public_records()` is a rights-filtered released-head projection and starts empty.

Role assignments, qualifications, person links, drafter assignments, rights decisions and public heads have no app write grants. Public readers cannot select private tables. A hidden button is not the permission boundary: the database denies forbidden operations directly.

## Integration tests and limits

Run `node --import tsx --test tests/integration/db-boundary.test.ts` with `DATABASE_URL_TEST` pointing at an explicitly disposable PostgreSQL database administrator. The suite creates its own temporary database and separate non-superuser login roles, applies the real migration and attempts actual SQL attacks. If the environment variable is absent, it reports a skip; that is not a passing database verification. It must be allowed to create/drop a disposable database and fixture roles. It never downloads a corpus or releases actual knowledge.

This slice does not implement reviewed rights adjudication, a complete publication transaction, external identity configuration, canonical import activation, file storage/quarantine, production abuse limits, a research queue, cache invalidation or a scholarly board. Those remain separate launch gates. Do not expose a migration-admin connection or treat this boundary as authorization to publish.
