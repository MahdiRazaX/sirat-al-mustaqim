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

## Tanzil source-verification preview

Migration `0003_quran_source_preview.sql` adds a separate `sirat_sources` witness store. The administrator-only `node scripts/db-import-quran.mjs` command reads the ignored official acquisition manifest, validates original artifact/terms/notice hashes and the complete 114-surah inventory, inserts verses in batches, then compares every stored UTF-8 field against the raw source before committing. Repeating the same artifact verifies it without duplicating rows. The full original artifact and terms snapshot remain immutable private database evidence; no acquisition files are added to web assets or Git.

The source import records `pending_named_human_verification` and `canonical_approved=false`. The importer cannot approve either canonical text or scholarly knowledge. It preserves the exact third field of each indexed upstream row, including original diacritics and any introductory basmalah. It does not trim, normalize, synthesize ayah zero, split words or manufacture linguistic annotations. The complete displayed notice must match the original comment block.

Only `sirat_api` receives execution rights on `sirat_sources.quran_source_preview(surah,ayah)`. It receives no direct source-table reads or writes; AI/app/public-reader roles have no source-preview function grant. This projection returns selected original verses with edition/locator, per-verse checksum, artifact checksum, full upstream notice and official source/updates/license links. It excludes raw evidence artifacts and the private acquisition manifest. Source preview never enters `sirat_core.read_public_records()` or approved AI retrieval.

`GET /api/quran/source-preview/?surah=1` (optional `ayah`) requires server environment `SIRAT_SOURCE_PREVIEW=1`. If `VERCEL_ENV` is set, only `preview` and `development` are allowed; production is denied even if the flag is accidentally set. The deployed preview must retain platform access protection. The flag does not authenticate visitors. Responses are `no-store` and identify the witness as staged with named human verification pending.

`tests/integration/db-quran-source.test.ts` verifies the acquired original, corruption and notice-truncation rejection, idempotent native PostgreSQL storage, every one of the 6,236 projected verse fields, database write denials and separation from approved knowledge. Missing source files or `DATABASE_URL_TEST` produce explicit skips, never claims of completed verification.
