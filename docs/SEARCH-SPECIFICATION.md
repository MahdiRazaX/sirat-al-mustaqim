# Search Specification

Status: implementation specification. Search connects the Quran, encyclopedia, Mizan, Turath, library and shared historical records. It must preserve source identity and published-state boundaries.

## Query classes and precedence

| Query | Expected handling |
|---|---|
| Exact Quran reference, such as a surah/ayah pair | Parse and validate against the active canonical release; direct reference result first |
| Exact source or narration identifier | Resolve the named work/edition/numbering scheme; show ambiguity rather than guess |
| Arabic word or spaced root letters | Search exact display/annotation matches, then documented normalized/root forms |
| English title or transliteration | Match aliases and approved titles; explain close alternatives |
| Person, event, place or topic | Return the entity and linked approved claims/articles/events |
| Natural-language comparison question | Search approved claims, positions and comparisons; optionally use evaluated semantic retrieval |
| Unresolved question | Return approved open research dossiers with their limits, not a fabricated conclusion |

Exact references and literal identifiers outrank semantic similarity. Parsing a string as an exact reference does not authorize inventing a missing record. A reference's numbering scheme must be explicit where works have differing editions. Suggested corrections are labeled suggestions.

## Index documents

Each index document carries stable record ID, exact published revision ID/hash, type, language, title/aliases, approved permitted text, source/edition references, source rights scope, publication/withdrawal state and relevant facets. Index only material authorized for public search. Private submissions, reviewer notes, OCR drafts, AI job logs and staging imports use a separate access-controlled research index if needed.

Public search results should show the matched title, type, a short permitted contextual excerpt, reference, relevant uncertainty and the edition/revision where necessary. Highlighting must preserve grapheme boundaries and not alter canonical Arabic. A source's restricted full text cannot leak through a snippet, semantic answer, cache or export.

## Arabic and transliteration

Maintain original text separately from search-derived forms. Document normalization operations individually: optional diacritic removal, tatweel handling, alif variants and query spacing. Avoid aggressive normalization that collapses materially different terms without an exact-match path. Store root and lemma analyses by their source annotation release; a root search is not a claim that all words sharing a root share the same contextual meaning.

Map reviewed name and transliteration aliases to the same entity while preserving the reader's displayed form. Diacritic-free Latin input can match scholarly transliteration. Ambiguous aliases produce a disambiguation list. Mixed Arabic/Latin references must render with bidi isolation and remain copyable.

## Retrieval and ranking

Begin with database exact lookup, aliases, structured facets and full-text search. Add semantic/vector retrieval only after it improves an evaluation set and its model, cost, privacy and rights requirements are documented. Embeddings never determine authenticity, Mizan direction or theological truth.

Rank by exactness, reference relevance and useful editorial signals. Do not rank Shia or Sunni evidence higher solely by tradition or use an unratified Mizan score as a relevance feature. Show relevant opposing positions and internal disagreements when a query is comparative. Search analytics require a privacy and retention decision; avoid storing identifiable religious-interest histories by default.

## Publication consistency

Publication and withdrawal produce durable index-update jobs tied to the exact revision. Public queries must enforce current eligibility independently of a stale index; a withdrawn or private document cannot remain readable while reindexing catches up. Cache keys include the published snapshot/version and rights scope. A failed index update triggers an operational task and must not reopen restricted data.

Search results may link to a metadata-only source record when content rights are unresolved. Keep the distinction explicit. AI public answers use the same approved published snapshot but add sentence-level citation validation; search snippets alone are not sufficient approval for a new generated religious claim.

## Acceptance criteria

Reference parsing handles valid/invalid and ambiguous inputs; exact references appear before approximate results. Arabic with and without diacritics and common transliterations reach the intended reviewed aliases. Root search uses a named annotation release. Every public result resolves to an authorized current revision. Withdrawal and rights changes remove result text from HTML, APIs, caches and AI retrieval. Keyboard/screen-reader access, RTL display, pagination and empty states work on mobile. Evaluation includes a query with no approved answer and one requiring visible disagreement. A fixture result is labeled development-only and excluded from any production index.
