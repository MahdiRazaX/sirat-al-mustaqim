# Source acquisition status

**Update · December 14, 2026:** The official Tanzil Uthmani v1.1 artifact has now been acquired into ignored quarantine and structurally checked: 114 surahs, 6,236 verse records, SHA-256 `6933e133dd56db778c801bf738848454e43648105a151e8d84d86a7cae39ec5f`. See [the actual acquisition record](TANZIL-ACQUISITION.md). The owner’s subsequent connect-and-provide-content request authorizes the exact unchanged text in the protected, free, no-advertising Development/Preview reader with notices; the original acquisition manifest remains historical. Human canonical verification remains pending. The planning-only report below records the earlier state and is superseded for artifact availability, observed form method, counts and digest.

Checked: December 14, 2026 · Evidence review only · No scholarly release

The source and license registers remain the record of candidate status. This note selects a minimal next acquisition path; it does not clear rights, verify the Quran text, activate a corpus, or approve a scholarly publication. No corpus, annotation dataset, external repository or model was downloaded for this review. Official public documentation was inspected; the shell could not resolve `tanzil.net`, and the web tool could not retrieve its metadata artifacts. Therefore no artifact digest, inventory or byte-preservation result is asserted here.

## Canonical Arabic candidate

**Candidate:** `SRC-TANZIL` / `LIC-001`, Tanzil Quran Text, Uthmani script, version 1.1. The official release history dates v1.1 to February 12, 2021. Tanzil documents UTF-8 text and distinguishes Uthmani from reduced-symbol and simple-script variants. Select one variant and record every download option before acquisition. [Official download](https://tanzil.net/download/), [release history](https://tanzil.net/updates/), [encoding](https://tanzil.net/docs/download), [script types](https://tanzil.net/docs/Quran_Text_Types).

The text-specific notice identifies Creative Commons Attribution 3.0 and permits verbatim copying/distribution and website/application use. Conditions require unchanged Quran text, clear Tanzil attribution, a source link and reproduction of its copyright notice with copies and substantial derivatives. Preserve the complete notice from the acquired artifact; do not substitute the application's code license. Record permitted display, distribution and derived lookup uses separately. Text permission does not clear translations, audio, fonts or morphology. [Official text license](https://tanzil.net/docs/Text_License).

The general FAQ describes developer resources as available for noncommercial purposes. That broad statement should be captured alongside the more specific text notice during the named-use rights decision; do not extend text-specific permission to every resource on the site. [Official FAQ, For Developers](https://tanzil.net/docs/FAQ).

**Recommended smallest acquisition:** one official Uthmani text export with explicit verse identifiers, its embedded notice, a saved copy of the terms evidence, and a manifest. Start at the official download page. Its form is also reachable at [the official download endpoint](https://tanzil.net/pub/download/index.php). The documentation shows controls for script, output format, pause marks, sajdah signs, rub-el-hizb signs, tatweel and sequential tanweens. This review did not inspect the form's wire field names or retrieve an export: do not present a guessed POST body or mirror URL as verified. Capture the final request, response filename and chosen options when acquisition proceeds.

Tanzil's [metadata documentation](https://tanzil.net/docs/Quran_Metadata) identifies metadata v1.0 and links [quran-data.xml](https://tanzil.net/res/text/metadata/quran-data.xml) and [quran-data.js](https://tanzil.net/res/text/metadata/quran-data.js). Metadata includes surah names and ayah counts, but its exact downloaded inventory and notice were not inspected here. Review that artifact's rights separately. Do not execute downloaded JavaScript to obtain metadata; prefer inert XML with external entities disabled.

## Pinning and validation contract

The download page is a mutable endpoint, so the release name alone is not an immutable pin. Before parsing, record the exact response bytes in ignored quarantine storage and calculate SHA-256. The manifest must include source/release/script, complete option selection, request URL/method, UTC retrieval time, original filename, byte length, encoding, SHA-256, notice digest, rights record and intended uses. Current artifact hash and byte length are **not acquired**.

Validate unique `(surah, ayah)` keys, the complete selected inventory and per-surah counts against a separately recorded upstream inventory. The product specification expects 114 surahs; the exact acquired ayah and word counts remain **unmeasured**. Do not copy a third-party mirror's count or digest into this manifest. Preserve source text code points verbatim; keep normalization and token spans in separate derived layers. Record numbering and basmalah treatment explicitly rather than manufacturing ayah zero records.

Acquisition may end at quarantine. Activation additionally requires the project's deterministic dry-run report, failed-row checks, source-to-parsed text comparison, discrepancy review, a named human Quran verifier and a human release decision bound to the immutable hash. No AI-created approval or silently corrected text is permitted.

## Annotation candidates

| Candidate | Observed official terms and format | Next gate |
|---|---|---|
| `SRC-QAC` / `LIC-002` | [QAC download](https://corpus.quran.com/download/) identifies v0.4, contact-email verification and GNU licensing alongside verbatim/no-change file conditions. | Do not enter an invented email, bypass the form or redistribute transformed annotations until the recorded terms question is resolved. Keep raw annotation bytes unchanged. |
| `SRC-MAQAM` / `LIC-004` | [Maintainer README](https://github.com/CAMeL-Lab/MAQAM-Quranic-Corpus#license) distinguishes CC-BY-4.0 data/original annotations from MIT code and underlying Tanzil text. It requests attribution, license link, change disclosure and paper citation. The [linked dataset](https://github.com/CAMeL-Lab/MAQAM-Quranic-Corpus/blob/main/data/MAQAM%20Dataset.csv) is a CSV; its rows and schema were not downloaded. | Pin a full commit plus selected-file SHA-256 and notices, inspect data lineage, then validate explicit token alignment. Do not run the research pipeline or download models merely to display annotations. |

Translation, tafsir, hadith, audio, historical chronology and modern editorial editions retain their existing separate clearance requirements. No candidate above supplies approved theological conclusions.

## Upstream code repository audit

**No full upstream clone is necessary for the current app.** The existing package manifest and lockfile select Next.js, React, TypeScript, validation/testing tools and their published package artifacts. Install those pinned packages through the package manager and retain dependency license notices. Cloning the full Next.js, React, Supabase, PostgreSQL, Playwright or UI reference repositories would add unrelated code and would not provide source-content rights.

Use a supported PostgreSQL distribution/container pinned by version and image digest for local database work; no PostgreSQL source build is required. Add a pinned provider SDK only when a concrete adapter needs it. pgvector, AI SDK, CAMeL Tools and Wikibase are optional later capabilities, not prerequisites for exact references, staging validation or editorial permissions. MAQAM's model-running instructions are external documentation, not instructions to execute in this project. A future source patch would justify a separately documented shallow clone pinned to its exact commit; that need does not exist for this milestone.
