# Git and development workflow

## Repository shape

Keep these documentation directories in the repository. During kickoff, add `apps/web`, `apps/worker`, `packages/domain`, `packages/ui`, `packages/db` and `tests`. Begin with workspace tooling only if it serves the implementation; do not create empty packages merely to match a diagram. One shared domain layer owns claims, citations, events and release policy.

Use `main` for reviewed local integration and short feature branches such as `feat/quran-word-slice` or `docs/source-rights`. No remote, account, repository publication or CI billing setup is included in this delivery. `.github` templates are inert local templates.

## Changes

Each pull request or local review describes the concrete behavior, affected decisions, source/data impact, validation and remaining risks. Include a screenshot for visible changes and a permission-negative test for an access change. Separate corpus changes from code changes so reviewers can inspect import manifests and diffs.

Commit original source files and lockfiles. Do not commit `.env` files, database backups, private submissions, downloaded restricted corpora, service keys, proprietary fonts, build output or model caches. Public downloadable datasets require a manifest and explicit rights review; an ignored folder is not a data governance control.

## Dependency policy

At implementation, verify official compatibility, pin dependencies and retain a lockfile. Minimize libraries. Review licenses, transitive notices and security advisories. Keep automated dependency upgrades reviewable; no unattended production release. Supabase/Vercel SDKs belong behind adapters; a local database and fixture adapter should support development without public infrastructure.

## Documentation and decisions

Use `docs/ADR-TEMPLATE.md` for material engineering decisions. Update API/schema/docs together. Preserve the decision register and distinguish approved product direction from an implementation choice. Rebuild the master file and package manifest after editing the handoff. Do not leave stale generated standalone files in a release ZIP.

## Future CI checks

After app implementation, configure lint, typecheck, unit/integration tests, package verification, secret scanning and production build. Database policy tests use an isolated local/ephemeral database with synthetic fixtures. A preview deployment is a separate externally authorized step. Browser tests must not use live scholarly data or production accounts by default.
