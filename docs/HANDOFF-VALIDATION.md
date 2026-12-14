# Handoff validation — integrated v1.1

Planning baseline: December 13, 2026. Target: January 1, 2027. This records checks of a specification and static design reference, not a finished website or approved scholarly corpus.

## Source and design review

The supplied Brand Library v1 ZIP contains 21 files. Its original archive is preserved with SHA-256 provenance, and the PDF/PPTX remain unchanged. All 31 PDF pages were rendered for visual review; the companion deck contains 31 slides and passes ZIP integrity checks. The PDF uses embedded Liberation Serif, Amiri and DejaVu preview fonts. Those subsets were not extracted, installed or treated as webfonts. Intended-font/native Arabic review remains open.

The incoming source's approval/precedence and prior-validation assertions were treated as source claims. The current user request authorizes design reconciliation. Instructions about future implementation, font acquisition or image generation did not authorize those actions during this task.

Independent review reconciled the typography-only identity, sharp controls, type ramp, 68ch/column/breakpoint values, imagery/motion rules, Mizan labels, evidence relation names, exact AI disclosure and source-coverage facets. The existing 64-table logical model and nine synthetic exchange examples retain their domain meaning. Strong Mizan tiers remain disabled pending ratification.

## Current token checks

Calculated sRGB contrast: emerald/white 9.93:1; muted/white 5.92:1; input-border/white 4.54:1; dark accent/ink 14.82:1. Component states and actual fonts still require visual inspection; these pairs do not certify accessibility.

Canonical numeric values live in `design/brand/DESIGN-TOKENS.json`. Generated CSS, root token/wordmark compatibility paths and standalone HTML are checked for drift. Package checks parse JSON, CSV and SVG; resolve relative Markdown links/local JSON references; verify source/license IDs, original archive/source hashes and the file manifest; check PDF headers and ZIP/PPTX CRCs. The release script freshly extracts and verifies the final ZIP.

Full Draft 2020-12 validation and PostgreSQL execution were not performed; the optional validator and database are not part of this handoff. The package verifier reports its schema-subset check explicitly. SQL is a reference design, not a secure migration. Publication/RLS/reviewer integrity must be implemented and tested separately.

## Browser reference

Current local browser results are recorded in `design/brand/docs/VALIDATION.md`. Supplier test claims remain recoverable in the original ZIP and are not substituted for current test evidence. Browser checks concern a static specimen: no database, authentication, canonical import, approval engine or production AI is connected. Verse/article/date/scale examples remain visibly labelled and excluded from approved knowledge.

## Scope and remaining work

No application, dependency installation, infrastructure, font installation, domain, repository publication, scholarly board, canonical corpus import or historical bitmap generation was performed. The original source chronology remains pending. Imported design assets retain their recorded rights boundaries; the request does not infer a blanket external redistribution license.

Native Arabic and actual-font review, scholarly depiction policy, per-work source rights, real access-control tests, backup/restore, screen-reader/production accessibility and launch sign-off remain future gates. The January 1 target is conditional on the release checklist.

## Reproduce

```sh
python3 scripts/sync_design.py
python3 scripts/build_master.py
python3 scripts/verify_package.py
```

`python3 scripts/package_release.py` performs synchronization, builds the standalone master, runs package checks and creates/extracts/verifies the local download ZIP. It does not initialize Git, create services or publish anything.
