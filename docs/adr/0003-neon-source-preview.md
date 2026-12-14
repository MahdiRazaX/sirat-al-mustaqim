# ADR 0003: Neon and a separate Quran source-verification reader

Date: December 14, 2026 · Status: Implemented for protected Development and Preview

## Context

The owner approved a free Neon database connected only to Development and Preview, then explicitly prioritized a connected database and usable content over completing the whole platform. The previous working account/editorial slice used local PostgreSQL. The approved scholarly collection remains empty.

## Decision

Use the approved `sirat-development` Neon Free resource with the existing PostgreSQL adapter and migrations. Keep its provider administration credential outside the Preview web runtime. Use a dedicated `sirat_api` login without superuser, role creation, row-policy bypass or owner membership. The migration administrator receives explicit SET membership because Neon administration is not a PostgreSQL superuser. Provider-specific setup stays in scripts, preserving the replaceable `pg` boundary.

Add migration `0003_quran_source_preview.sql` with a separate `sirat_sources` schema. It stores an immutable pending source witness: original downloaded artifact and terms bytes, their hashes, acquisition metadata, full upstream notice and verbatim verse fields. App access is only through a bounded read function; it cannot read raw artifacts or mutate text. No canonical approval transition or scholarly release is added.

Import the unchanged official Tanzil Uthmani v1.1 export after inspecting its download form and text-specific use terms. Preserve its exact source fields, marks, basmalah treatment, attribution and full notice. Store it only for the owner-authorized protected source preview, free and without ads. Downloads remain outside public Git and deployment source bundles. Named human Quran verification remains pending; no approval or rightsholder identity is fabricated.

Expose the reader only when `SIRAT_SOURCE_PREVIEW=1`; explicitly reject Vercel Production environments even if that flag is set. Retain Vercel deployment protection. This flag is environment gating, not user authentication. The reader shows the pending status, named source and license; the public approved-knowledge projection does not retrieve this witness. No AI answer or interpretation is generated.

## Verification and limits

Actual import verification compares all 6,236 stored verses, per-verse hashes, original raw bytes and terms against the acquired artifact. PostgreSQL tests exercise every chapter projection, corrupt imports, truncated notices, immutability, idempotence and app privilege denials. Independent checks against the actual Neon API login confirm the restricted role and permission errors. Browser tests read actual Neon-backed text, exercise navigation and clipboard equality, and check automated accessibility and reflow.

The hosted preview returns HTTP 200 for the reader and its database-backed source endpoint. Approved public records remain zero. These results establish the engineering source-reader slice; they do not establish independent canonical verification, real hosted email delivery, scholarly review, backups/restoration or a public publication service.
