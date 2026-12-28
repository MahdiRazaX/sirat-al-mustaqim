# 0039 · Private community recovery

27 December 2026 · Operator procedure for the dedicated community database.

## Scope and coverage

The [Neon plan table](https://neon.com/docs/introduction/plans) lists up to six hours of instant restore on Free, subject to a 1 GB change history limit. Check the project’s actual [history window](https://neon.com/docs/postgres/backup-restore/history-window) and the earliest available point before relying on it. This documentation check does not verify a particular project’s settings, retention or restore readiness.

Use the operator utility to retain an encrypted snapshot outside the live database. It runs on demand. It does not schedule uploads or establish an off-site copy. A snapshot captures one consistent read-only PostgreSQL transaction on the limited application role. It preserves member IDs, roles, public passkey credentials and counters, evidence including private files, AI findings, publication states, withdrawals and the append-only decisions. It omits sessions, passkey challenges, invitations, request limits, transient screening leases, server secrets and the Quran and study databases. A member’s public credential cannot replace their own device or private passkey.

The file uses the [Node.js cryptography library](https://nodejs.org/docs/latest-v24.x/api/crypto.html) for AES-256-GCM with a randomly generated 256-bit key, a new 96-bit nonce per export, authenticated format and environment labels, and a 128-bit authentication tag. The exporter verifies the archive before linking it into place. Recovery checks the entire file before reading the first record and validates it again before commit. It streams records and keeps PostgreSQL’s original JSON text so large counters and timestamps keep their precision. Existing snapshots and keys cannot be overwritten by these commands.

## Create a snapshot

Run from the repository root on a trusted machine with Node.js 24 and the locked dependencies. First test with the disposable local database.

```sh
node scripts/community/backup.mjs init local
node scripts/community/backup.mjs export local trial
node scripts/community/backup.mjs verify local trial
node scripts/community/backup.mjs drill local trial
```

Use init only once per environment. For a subsequent export, supply a new name such as a timestamp with letters, digits, hyphens or underscores. For an authorized live snapshot substitute production for local in the **first three commands only**. The export reads the matching limited credential from .env.community.test.local or .env.community.local. Verification is offline. Never put secret values in command arguments, logs or chat.

The utility creates private directories with owner-only access and files with mode 0600.

- `data/private/community-keys/<scope>.key` contains the recovery key. Secure a separate protected copy in an approved offline key store. Never commit, upload or send it with the snapshot.
- `data/private/community-backups/<scope>-<name>.sirat` contains the encrypted snapshot. Treat it as sensitive. A file ending in .part is incomplete or unpublished and must never be a restoration source.
- Both paths are ignored by Git. Storing both on one machine leaves a shared risk of loss or theft. An approved independent backup location and retention policy are separate operational decisions.

## Test or recover

The **drill** command is local-only. It uses the local test database owner from .env.community.testdb.local, creates temporary copies of the three current tables with indexes and constraints, adds the corresponding foreign keys, imports the original fields and regenerates screening leases. It compares every restored record with its original fields, checks row counts, advances the decision identity and rolls back. It never replaces a populated table. Run this against a migrated disposable database containing representative records, including a synthetic file and published and withdrawn decisions.

For a full isolated **restore**, prepare an empty PostgreSQL database named sirat_community_restore on loopback only. The PostgreSQL cluster must already have the baseline sirat_intake role. Use an isolated cluster with a NOLOGIN role for a disaster recovery exercise. Configure the target owner URL in `.env.community.recovery.local` as DATABASE_URL_RECOVERY, using 127.0.0.1 and no URL query parameters. Keep this file private. Use the same repository revision as the snapshot to supply the matching installation SQL.

```sh
node scripts/community/backup.mjs verify local trial
node scripts/community/backup.mjs restore local trial
```

The scope denotes the **source archive**. The target is always the isolated loopback database. For production evidence, use only an authorized, trusted, encrypted recovery machine. Decrypted data will reside in the recovery database and may also reside in its write-ahead logs. Existing community schemas are refused. Recovery installs the matching schema, revokes runtime access to it and restores the archive in a single transaction. It does not switch production traffic or grant live privileges.

Before a possible separately authorized cutover, compare counts and released records with the latest available evidence. Check for later withdrawals, changed rights, disabled accounts and intervening corrections. Reconcile passkey counters against the most recent trusted state. Resume stale AI screens from the publisher desk. Restore any necessary limits before opening traffic. Keep the original relying-party domain for passkey verification, invalidate existing sessions, and issue fresh invitations only when appropriate. An earlier archive may contain private or withdrawn material that must not return to public view.
