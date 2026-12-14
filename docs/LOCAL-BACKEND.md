# Local server-backed development

December 14, 2026 · Node.js 24 · Development data only

The app now serves 19 page routes plus Node.js API routes. Public reading pages can render ahead of time, while accounts and private contributions use a running Next.js server, PostgreSQL and Better Auth. The normal build is no longer a static-only deployment. A static export cannot provide account or editorial APIs.

## Start the local services

Run these commands from the repository root. Install the exact locked dependency versions first:

```sh
npm ci
```

Keep PostgreSQL running in its own terminal:

```sh
node scripts/local-postgres.mjs
```

The script binds the persistent development cluster to `127.0.0.1:55439`, creates `sirat_dev`, and writes an ignored `.env.database.local` with the migration/test administrator connection. Local database state and its generated credential file remain under ignored `data/private/`. Stop the process with Ctrl+C; the local cluster persists for the next start.

In a second terminal, apply the checksum-tracked editorial migrations, then create the separate application service logins:

```sh
node --env-file=.env.database.local scripts/db-migrate.mjs
node scripts/configure-local-services.mjs
```

The second script writes private `.env.local` and `apps/web/.env.local` files with separate `SIRAT_DATABASE_URL` and `AUTH_DATABASE_URL` credentials, the `sirat_auth` schema, a generated Better Auth secret and `BETTER_AUTH_URL=http://127.0.0.1:3001`. It reuses its generated service secrets on subsequent runs. It does not place the migration administrator connection in the web app environment.

Do not commit these environment files, `data/private/`, mailbox messages, database dumps or generated tokens. The ignore rules cover them; keep actual values out of screenshots, logs, issue descriptions and shell arguments. `.env.example` describes configuration without credentials.

## Plan and apply the authentication schema

Better Auth generates its own database tables. The migration script uses the installed library's `getMigrations` API; there is no hand-written substitute schema. The default operation only plans changes:

```sh
node scripts/auth-migrate.mjs --out outputs/auth-migration.sql
```

Review the generated SQL and the printed plan. Copy the exact SHA-256 from that plan, then replace `REPLACE_WITH_PRINTED_SHA256` in this command:

```sh
node scripts/auth-migrate.mjs --apply --expect-sha256 REPLACE_WITH_PRINTED_SHA256
```

The digest covers the library's compiled SQL, not the additional comment header in the saved file. Applying a different plan fails. The output file is created without overwriting an existing file; use a new filename for a later review. Run the planner again after applying to confirm that no changes remain. The auth schema must already exist and be selected through the dedicated auth connection.

## Enable local email capture

Registration remains disabled until a verification-email transport is configured. To exercise registration locally, start the disposable mail capture process in another terminal:

```sh
node scripts/local-mail.mjs
```

It listens only on `127.0.0.1:2526` and writes each captured message to ignored `data/private/mailbox/*.eml`. It does not send Internet email. Add the following development settings to both private `.env.local` and `apps/web/.env.local` files:

```dotenv
SMTP_HOST=127.0.0.1
SMTP_PORT=2526
SMTP_FROM=accounts@sirat.local.test
SMTP_SECURE=false
```

Leave `SMTP_USER` and `SMTP_PASSWORD` unset for this local capture server. Exact loopback hosts may use plaintext capture; external SMTP connections require TLS and certificate verification. Use real authenticated mail transport and its own credentials for a future hosted environment.

A captured verification link can exercise token handling, verified-email state and sign-in. It proves control of this local development flow, not ownership of a real mailbox, a real person's identity, a scholarly qualification or editorial appointment. Use clearly disposable `.test` accounts and no private research content.

## Run and inspect the app

The local service configuration selects this exact origin. Keep `apps/web/.env.local` set to `BETTER_AUTH_URL=http://127.0.0.1:3001` and start Next.js with the matching port:

```sh
npm run dev --workspace @sirat/web -- --port 3001
```

Open [the local app](http://127.0.0.1:3001), then [Account](http://127.0.0.1:3001/account/), [Contribute](http://127.0.0.1:3001/contribute/) and [Studio](http://127.0.0.1:3001/studio/). Restart the dev server after changing environment configuration. A sign-up stays signed out until email verification and a subsequent successful sign-in. Missing configuration or a failed database connection produces an unavailable/setup state; it does not create a simulated session.

The separate `/demo/contribute/` and `/demo/studio/` routes are labeled browser-local specimens. They do not create accounts, save database submissions, grant review powers or publish research. All scholarly collection, fixture and source-rights disclosures still apply.

## Database and API boundary

| Connection | Purpose and authority |
|---|---|
| `.env.database.local` administrator | Local setup, schema migrations and disposable database tests. Never the web app credential. |
| `AUTH_DATABASE_URL` / `sirat_auth` | Better Auth accounts, sessions, verification and database rate limits in its dedicated schema. |
| `SIRAT_DATABASE_URL` / `sirat_api` | Trusted server-to-editorial bridge with restricted functions and row policies; rejected if it has superuser, role-creation, row-policy bypass or core ownership powers. |

The server obtains the account ID and verified flag from a validated session. Within a transaction, the exclusive API login sets that identity and invokes editorial functions. Browser JSON cannot supply an actor, verification flag, reviewer role or publication permission. Other database login sessions derive identity from `session_user`, so a forged session-setting value cannot impersonate the API bridge.

Revisions and review decisions are immutable. New revisions receive new database-computed hashes and supersede prior workflow states. Review requires an assigned, currently qualified independent human; another account linked to the author's person cannot self-review. An account and a verified email do not automatically grant those permissions. Publication fails for every actor in this milestone, and the public knowledge projection remains empty.

## Checks

Application checks:

```sh
npm run check
```

Actual PostgreSQL permission checks, with the local database process running:

```sh
node --env-file=.env.database.local --import tsx --test tests/integration/db-boundary.test.ts
```

The completed local run reported **13 passing test results**: the enclosing database suite and its 12 boundary subtests, including migration `0002_revision_supersession.sql`. The suite creates a temporary database and separate non-superuser login roles, attempts real forbidden SQL, then removes its temporary records and roles. It covers draft isolation, identity forgery, self-review, stale hashes, immutable history, qualification expiry, AI scope, supersession and denied publication. Use only an explicitly disposable database administrator. If `DATABASE_URL_TEST` is absent, the suite skips; a skip is not database verification.

CI runs this same integration command against an ephemeral official PostgreSQL 17 service with clearly disposable test credentials. Its image digest was verified against Docker's official registry on December 14, 2026 and matches the [official image metadata](https://github.com/docker-library/repo-info/blob/master/repos/postgres/remote/17.md). The existing initial GitHub baseline was green; the expanded server/SQL CI must complete its own run after the new commit is pushed. Browser account and API flow checks remain separate from these direct database tests.

## Hosted services and release limits

The owner authorized a development preview in the connected Vercel team under its existing plan. That does not activate a scholarly release or provision a database. The current server-backed candidate still needs the connected Vercel login and hosted runtime configuration; Neon provisioning needs the account connection and acceptance of its service terms. GitHub connector operations need its account sign-in/connection as well. An existing remote repository or earlier static preview does not establish that the new backend is hosted or its updated CI has passed.

Until those connections are completed, the durable account/editorial backend is local. No production database credentials, production mail delivery, hosted account service, backup/restore proof, rights-cleared canonical corpus or scholarly publication is claimed. Continue local engineering and keep source activation and human release gates separate from hosting setup.
