# Quran Engine

Status: implementation specification; source selection and imports remain subject to rights review and designated human verification. Planning baseline: 13 December 2026. This document does not supply an approved Quran corpus.

## Purpose and launch boundary

Make the Quran the platform's primary textual foundation: browse all 114 surahs, open a verse by stable reference, select each word occurrence, inspect linked morphology, and follow evidence into approved commentary and claims. The Jan 1, 2027 target is conditional on a complete, rights-cleared and verified text import. A small fixture is sufficient for development but must never be advertised as a complete Quran explorer.

English translations, tafsir, linguistic annotation and canonical Arabic are distinct layers with separate authorship, provenance, rights and revisions. A translation is not the Quranic Arabic text. A root is an analysis of a word, not an exhaustive explanation of its meaning in a verse.

## Record hierarchy

| Layer | Required identity and provenance | Reader behavior |
|---|---|---|
| Corpus release | Dataset, upstream release/version, script and numbering convention, source URL, acquisition time, rights decision, file digest, import version | Available from a source information panel |
| Surah | Corpus ID and surah number; sourced Arabic/English names and metadata | Stable list and direct navigation |
| Verse | Corpus ID, surah number, ayah number and original text bytes | Canonical display; selectable text; explicit script label |
| Word occurrence | Corpus ID, verse reference, token position and exact display span | Opens a word panel; every imported token is addressable |
| Morphological segment | Annotation release, token ID, segment index, tag and source analysis | Shows prefixes, stem, suffixes and alternate analyses |
| Lemma and root | Annotation release, normalized lookup form, original form, links and attribution | All linked occurrences; null where no root is assigned |
| Translation | Translator, language, edition/release, verse reference, rights and revision | Optional parallel text with attribution |
| Tafsir | Source edition, passage locator, covered verse range, original and permitted translated text | Distinguishes quoted source from editorial synthesis |
| Related research | Approved revision IDs for claims, narrations and articles | Published-only contextual links |

Persist external IDs and a mapping table; do not use a dataset's row order as the permanent identity. A token can have multiple competing linguistic analyses. Model a token-to-annotation relationship instead of replacing one corpus's analysis with another's.

## Text integrity

1. Store each acquired original artifact without alteration in a restricted staging location, subject to the source's terms. Record its SHA-256 digest before parsing.
2. Record the precise text family, script, diacritics, numbering and basmalah treatment. Do not merge datasets with different conventions without an explicit mapping and reviewer sign-off.
3. Preserve imported canonical Arabic separately from derived search text. Stripping vowels, normalizing alif, removing tatweel or transliterating may be useful for search; none of these operations may overwrite canonical display text.
4. Only a dedicated import path can create a new canonical corpus release. Contributors and AI services cannot update verse text or token boundaries.
5. An import correction creates a new version and documented change report; never silently rewrite the previous release. Public URLs identify their active release, and historical references remain resolvable.
6. Derive verse and token counts from the named release. Do not hard-code a universal word count. Validate all expected surah and verse records against that release's manifest.
7. Require designated human verification before activating a release. No AI-generated restoration of missing letters, diacritics, tokens or verses is permitted.

## Ingestion contract

Every ingestion run must provide: `import_id`, upstream identifier, retrieved artifact URL, upstream version or retrieval snapshot, acquisition timestamp, raw SHA-256, rights-register ID, parser version, script/numbering metadata, row counts, rejected rows, validation results and the responsible human decision. A missing license decision stops redistribution; a missing text-integrity check stops activation.

Processing is staged: acquire → hash → parse to staging → validate numbering and text preservation → compare a second check where available → generate discrepancy report → human verify → atomically activate the immutable release. Re-running the same artifact/parser pair must not duplicate records. Failed imports cannot partially become public. Incompatible annotation tokenization belongs in a separate annotation release with explicit alignment confidence and unresolved mappings.

## Word explorer

Selecting a word opens a keyboard-accessible panel containing the exact word and reference, grammatical segments, lemma/root where assigned, contextual gloss and dataset attribution. A root's lexical range must not be presented as the meaning of every occurrence. Show uncertainty and alternate analyses. Root results distinguish exact root annotation matches, derived lexical suggestions and semantic suggestions.

The original Arabic remains right-to-left with `lang="ar"`; references such as `2:3` use isolated left-to-right text. Do not break a grapheme cluster while highlighting. Provide a whole-verse reading mode and screen-reader labels; clicking each word is an enhancement, not the sole access path. Mobile panels become an accessible sheet or inline section with predictable focus restoration.

## Acceptance criteria

- A release's complete expected verse inventory loads with no duplicate canonical references or missing surahs; all counts reconcile with its manifest.
- Every token links to one verse and a stable position. Morphological segments preserve their upstream provenance and mappings.
- Exact reference lookup precedes approximate search. Unknown references produce a helpful error rather than an invented verse.
- Canonical bytes survive ingest/export checks under the documented storage encoding; derived normalization is separately testable.
- A contributor, AI service and ordinary editor each fail a canonical-text update attempt.
- Switching a release preserves old citations; a rollback restores the previous active release without losing the audit record.
- Every public translation and tafsir excerpt has a rights decision and attribution. Unlicensed text is unavailable from page HTML, API, search and export.

## Release slices

Week one: build the reference, verse and word UI with clearly synthetic or explicitly permitted fixtures, then implement the staging validator and release report. Before launch: acquire permission-cleared data, verify and activate the complete selected canonical release; add only rights-cleared translations and annotations that pass alignment checks. Additional translations, recitations, advanced syntax and further tafsir expand after launch. Recitation audio requires its own rights review and is not implied by text access.
