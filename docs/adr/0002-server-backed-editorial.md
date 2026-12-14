# ADR 0002: Server-backed accounts and private editorial persistence

Date: December 14, 2026 · America/Toronto  
Status: Accepted for local implementation; hosted configuration and scholarly publication remain separate gates.

## Context

ADR 0001 delivered a static interface with labeled synthetic data. Browser-local review transitions could demonstrate a layout, but could not authenticate a user, keep a durable private submission or enforce editorial permissions against a direct request. The current engineering milestone needs those properties without opening a publication path or importing unapproved source text.

## Decision

Run the Next.js app in server mode by default. Its 19 page routes retain the reading and discovery experience; Node.js route handlers add same-origin accounts and private editorial operations. `SIRAT_STATIC_EXPORT=1` is an explicit export option, not the backend deployment model. This decision supersedes ADR 0001's static-only runtime choice and its statement that the milestone has no database/account provider. Its brand, source-integrity, fixture and publication limits continue to apply.

Use the pinned Better Auth 1.7.30 library with PostgreSQL, email/password authentication, required email verification, database-backed rate limits and database-read session validation. The server requires explicit origin and secret configuration. Registration remains disabled without a configured verification transport; absent service configuration returns a setup/unavailable response. Exact loopback SMTP can use a disposable mail capture service for local tests; external SMTP requires verified TLS. Local captured verification is a test of the flow, not proof of real-world identity or scholarly qualifications.

Separate the authentication login/schema from the editorial API login. Better Auth owns only the `sirat_auth` schema. The app's restricted `sirat_api` login obtains its subject and verified flag solely from the trusted server's validated session. API writes validate fields and same-origin requests; SQL functions, grants, forced row policies, immutable records and independent review checks provide the second boundary. Migration administration remains outside the web app. The server rejects editorial credentials with superuser, role-creation, row-policy bypass or core ownership authority.

Apply real PostgreSQL migrations through the checksum-tracked runner. `0001_editorial_boundary.sql` establishes principals, protected grants, submissions, revision snapshots, assignments, review decisions, audit and an empty public projection. `0002_revision_supersession.sql` serializes revisions per submission and marks earlier workflow entries superseded before adding a new snapshot. Prior decisions stay immutable and cannot approve the replacement snapshot.

Generate authentication DDL from the installed Better Auth migration API. The local script defaults to a SQL plan; application requires the exact reviewed compiled-SQL SHA-256. It refuses incompatible/unsafe changes and requires the dedicated schema. Do not derive auth tables from memory or use a guessed database schema.

Keep the local demonstration routes separate from actual `/account/`, `/contribute/` and `/studio/` flows. Keep all source rights pending unless separately cleared. No API or database actor, including publisher and administrator, can release public knowledge in this milestone.

## Consequences

The app requires a running server and configured PostgreSQL for durable private work. Static previews can still illustrate reading, but cannot stand in for the authenticated backend. Sessions, API identity and database policies are exercised independently; an API credential remains a trusted server secret and is never supplied to a browser or AI worker.

Local helpers start PostgreSQL and an optional mail sink on loopback, create generated private service credentials and configure separate roles. Ignored environment/state files must remain outside Git, build archives and client output. Hosted services require actual account connections, completed provider terms, environment configuration, email delivery and operational checks. The existing hosting approval does not supply those dependencies or approve source-content release.

Direct integration tests require an explicitly disposable PostgreSQL administrator because they create/drop a temporary database and fixture login roles. CI supplies an isolated PostgreSQL 17 service, pinned to the manifest digest verified against Docker's registry. A successful unit run cannot substitute for these SQL checks, and an absent `DATABASE_URL_TEST` reports a skip rather than approval.

## Validation and remaining gates

The current local database run produced 13 passing test results (one suite plus 12 subtests), including both migrations, repeat-migration idempotency, private isolation, forged identity/role attempts, immutable records, stale snapshots, same-person self-review, revoked qualifications, revision supersession, scoped AI drafts and failed publication. The expanded CI runs those tests alongside existing type/lint/unit/build checks; its new remote result must be observed after push. Account/browser/API verification is reported separately as it completes.

Canonical corpus activation, reviewed rights adjudication, a complete human publication transaction, hosted backup restoration, production mail/abuse operations and an appointed scholarly board remain unfinished. No fixture, captured test email or local approval substitutes for those gates. See [LOCAL-BACKEND.md](../LOCAL-BACKEND.md) for exact setup and test commands.
