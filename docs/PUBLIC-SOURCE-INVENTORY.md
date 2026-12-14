# Public source inventory

This document defines the source-only boundary for `MahdiRazaX/sirat-al-mustaqim`. The owner authorized a public open-source repository separately from the earlier local starter handoff and Vercel development preview. Publishing code does not release a scholarly corpus or approve a religious finding.

## Included source

| Material | Public source scope |
|---|---|
| `apps/web` source and configuration | Authored app code, styles, and the numerical token projection used by the application; no generated build export |
| `apps/worker`, `packages` | Draft/research worker and domain/import-validation foundations; no credentials, corpus, or live provider data |
| `tests`, `.github`, application scripts | Reproducible checks, synthetic fixtures, source templates, and CI |
| Original project documentation, `research`, `schema`, `prompts`, `examples` | Specifications, bibliographic/rights leads, logical model, and synthetic contracts; these are not a production database or reviewed scholarly collection |
| `apps/web/public/fonts` | Unmodified Amiri and Aref Ruqaa files with their SIL Open Font License notices |
| `docs/FONT-PROVENANCE.json` | Official font releases, versions, and SHA-256 records |
| `package.json`, `package-lock.json` and configuration | Pinned package inputs; installed dependencies are obtained with `npm ci` |

Original project code and original starter documentation use the root MIT license. Third-party files keep their own license terms. Times New Roman is a system font reference and no proprietary Times New Roman font binary is distributed. An application font license does not grant rights to a source edition, translation, dataset, or brand library.

## Excluded local material

The following files and directories remain in the owner’s workspace and are ignored by Git. Exclusion preserves them locally; it does not delete or rewrite the originals.

| Material | Reason |
|---|---|
| `BRAND-PREVIEW-v1.1.html` | Owner-supplied standalone brand reference |
| `SIRAT-AL-MUSTAQIM-MASTER-v1.1.md` | Owner-supplied complete handoff reference |
| `sirat-al-mustaqim-codex-starter-v1.1.zip` | Original supplied archive |
| `MASTER-SPECIFICATION.md`, `FILE-MANIFEST.json` | Generated complete local handoff and its inventory; may embed or enumerate excluded reference material |
| Entire `design/` directory | Imported brand library and compatibility mirrors with public redistribution clearance pending, including reference PDF/PPTX files, HTML/SVG/CSS sources, and `design/brand/references/` archives |
| `.env` variants, key files, `.vercel/`, `.supabase/`, local agent/cloud configuration | Credentials, provider identity, and workstation state; `.env.example` remains a placeholder template |
| Raw, private, quarantined or staging research; backups and database files | Unreviewed rights, privacy, and operational data |
| `node_modules/`, `.next/`, `out/`, `dist/`, caches, `outputs/`, `work/`, test reports | Rebuildable output and local evidence, not repository source |

Do not force-add these paths. Review the proposed Git diff and source inventory before a public push. New material requires its own rights check; `.gitignore` is a boundary for ordinary staging, not a substitute for reviewing what is committed.

## Public-clone checks

The app builds from the public source without `design/` or the original handoff files:

```sh
npm ci
npm run check
npx playwright install chromium
npm run test:e2e
```

`npm run check` includes the production export needed by the browser tests. No scholarly corpus or backend service credential is required for these interface checks.

The inherited master-generation, original-package verification, and full handoff-release scripts depend on excluded reference material. Run them only from the owner’s complete local handoff. Their presence in source does not mean the public clone includes the original owner files or that their output is cleared for public distribution.

## Preview and research boundaries

The protected development preview now also reads a licensed Tanzil source witness from Neon; the source remains pending named human canonical verification. No raw source bytes or downloaded terms pages are included in the public repository or deployment source bundle. Synthetic examples stay labeled and outside approved public retrieval. Real authentication, database-enforced private access, source rights clearance, canonical-text verification, qualified independent review, transactional publication, and operational readiness remain separate implementation and release gates.

A software contribution, CI pass, repository license, or Vercel deployment cannot satisfy those gates. No scholarly source text, corpus, private contribution, or research archive is included merely because the code repository is public.

## CI dependency provenance

CI pins the official GitHub actions to full commits verified against their release pages: [actions/checkout v4.2.2](https://github.com/actions/checkout/releases/tag/v4.2.2) at `11bd71901bbe5b1630ceea73d27597364c9af683`, and [actions/setup-node v4.4.0](https://github.com/actions/setup-node/releases/tag/v4.4.0) at `49933ea5288caeca8642d1e84afbd3f7d6820020`. The workflow grants read-only repository contents access and runs the application check command; it does not deploy or publish scholarship.
