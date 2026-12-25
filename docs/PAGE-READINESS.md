# Reading preview · December 24, 2026

**December 25, 2026 amendment.** [AI comparison v1](adr/0014-ai-editions.md) publishes documented AI assessments independently of optional human endorsement. Earlier human-only gates below apply to the endorsed collection. Source permissions and Quran integrity remain mandatory.

| Area | Available |
| --- | --- |
| Home and search | Sixteen topic links, Arabic and English aliases, direct verse entry, exact pasted Arabic lookup and direct links to matching source records and guide sections |
| Quran | 114 surahs, 6,236 Arabic and English pairs, whole-translation word and phrase search, chapter, study and manuscript filters, attribution and copy |
| Mizan | Sixteen published AI assessments, non-directional scales, source matrices, counterarguments, dependency notes and review limitations |
| Turath | 80 records including 76 source locators used by 79 study citations and four independent readings, with a searchable catalogue, eight overlapping collections, assessment filters and links between studies |
| About, methodology, licenses | Scope, review status and attribution |

The app has no account, submission, AI answer or publication interface. The deployment uses Vercel access protection. [Reading edition and sources](adr/0005-reading-edition.md).

Named human canonical verification, independent review of the comparisons and permissions for any future reproduction of linked commentary or hadith texts remain outstanding. The human-endorsed collection is empty. AI editions are available separately.

Both Mizan and Turath let readers open the study verse and cited context passages in place. Each selection fetches the verse again, checks the study link and shows the source attribution. Closing the panel removes the text.

The [manuscript filter](adr/0010-manuscript-passages.md) covers 63 verse positions. Five also have a study link, giving 87 distinct verses linked to at least one study or manuscript record.

English search and the reader offer [context links](adr/0008-context-passages.md) alongside primary studies. The linked-study filter currently covers 29 distinct verses across 16 studies.

All sixteen [protected guides](adr/0006-study-guide.md) include comparative arguments, transmission notes and word glosses with selected roots. The sixteen passages have 300 word positions. Standalone recitation marks remain in the verse and are skipped in the word index. For Thaqalayn and Ghadir, 4:59 and 5:67 are related passages. The other Quran verses retain their Arabic and English reading view.

Mizan can focus each matrix on one or two comparison or transmission paragraphs. When two passages are selected, each row indicates whether A, B or both cite that locator. Sharing a catalogue identifier does not establish common conclusions. Distinct identifiers do not establish independent transmission. The methodology guide explains all six scale labels separately from the study findings. All 143 passage views use the citation lists in the staged guides. A shared report links across studies when both its identifier and edition URL match. The scoped view preserves the full proposition and pending scale.

The Turath comparison view accepts two distinct source IDs from the same study. The URL preserves their order. The view shows each edition, locator, draft note, attributed assessment when available and a direct link to the corresponding Mizan evidence row. The dependency note covers the study as a whole.

Each source record links to its exact Mizan evidence row. Expand “Where this source is cited” to jump to the comparison and transmission paragraphs that cite the record in that study.

Evidence search runs in the browser over the validated, uncached study preview. A report can have several results when different studies cite it. Search covers linked metadata and original notes. External works are not indexed. Outside the protected preview, the topic directory remains available and the source search reports that it is unavailable.

[Search and dossier design](adr/0007-english-search-and-dossiers.md). The available archive is a selected research collection. Material outside these sixteen studies, broader manuscript coverage and formal classifications remain outstanding.

The Manzilah guide links to 20:29 as the start of the request for a helper. The comparison identifies the Tabuk setting through al-Bukhārī 4416 and distinguishes the shorter formulation in Muslim 2404a. Its draft proposition remains pending.

The latest draft guides cover Saqifah (42:38), Fadak (27:16), Imamate (2:124), succession (26:214), twelve successors (5:12), divine justice (4:40), infallibility (53:3) and occultation (28:5). These passages are entry points for comparison. Historical claims require separate evidence.

[Independent Turath readings](adr/0009-independent-heritage.md) cover two letters attributed to Imam ʿAlī (peace be upon him), the compiler’s preface and a Birmingham manuscript catalogue entry. These summaries are pending review. No translated letters, images or manuscript transcriptions are hosted.

The [private review packet](adr/0011-draft-review-packets.md) covers staged study and heritage records. Version links check the current digest before displaying a draft. These are read-only checks and confer no editorial authority.

The private database now [checks proposed Mizan review bundles](adr/0012-mizan-review-bundles.md) for two theological reviewers, a separate editor and an independent publisher. No public route or release authority is attached to this check. The reading preview remains separate from editorial submissions.

[Private recusal controls](adr/0013-review-recusals.md) prevent conflicted reviewers from supplying a qualifying decision across accounts and revisions of the same submission. A recorded rejection survives recusal. Human conflict adjudication and reviewer appointments remain outstanding.

## Narrator lookup in the protected preview

Search Turath by transliterated narrator name with or without diacritics. The draft index covers 44 paths in 28 selected reports from six collections. The comparison shows matching labels across branches. Aliases, abbreviated names and embedded speech still need human reconciliation. A name match has no effect on a Mizan finding.

The private input contains pairs of reference ID and a record with routes (ordered name arrays), note and checked date. Run `node --env-file=.env.database.local --import tsx scripts/db-stage-routes.mjs data/private/routes-all.json` locally. Unknown references and conflicting data roll back the batch. Rebuild the private review packet after staging. Never transfer a decision across different revision hashes.

## Reader navigation

The verse field accepts English words across all 114 chapters. Linked matches open the study, evidence matrix or source list directly. Context and manuscript links retain their distinct labels. Both study directories filter by verse and title. Each Mizan scale preview shows the draft proposition and what would clarify it. Turath can limit the archive to records with mapped routes. Frosted navigation uses an opaque fallback with reduced transparency. Reading panels remain solid cream.
