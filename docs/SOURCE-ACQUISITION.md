# Source acquisition and rights workflow

The public knowledge base grows through a controlled source pipeline. A source register lists candidates; a separate edition-level acquisition record determines what can actually be processed and displayed. Research relevance and publication rights are independent decisions.

## Acquisition record

Before ingesting a selected work, require: stable source ID; title; author/attribution; composition date or uncertainty; tradition and scope; edition; editor; publisher; publication date; volume/page/hadith/verse identifiers; translator; language; resource URL; release tag or immutable version; retrieval date; file SHA-256; rights holder; exact license/permission evidence; permitted uses; limits; attribution template; review owner; approval record; revocation/expiry conditions; and import batch ID. Do not invent absent fields. Record unknowns explicitly.

Track permissions separately for original Arabic, modern critical edition, translation, notes, scans, illustrations, audio, OCR, metadata, annotations, derived exports, embeddings and model training. A public-domain underlying work does not settle all of these scopes. A website's permission to host a translation does not automatically authorize this project.

`candidate -> edition_selected -> rights_review -> rights_cleared_for_named_uses -> quarantined_import -> integrity_validation -> scholarly_review -> human_release`. A failed or unresolved gate returns a blocked record with its reason. Rights clearance permits only the recorded uses; it is not approval of religious or historical accuracy.

## Current priority and blockers

Start with the unmodified canonical Quran text after selecting the script/release and satisfying the [Tanzil conditions](https://tanzil.net/docs/Text_License). Keep annotations and search normalization outside that source text. Do not bundle corpora in this specification.

The [QAC download terms](https://corpus.quran.com/download/) and [linked GNU text](https://corpus.quran.com/license.jsp) need a recorded resolution before transformed data redistribution. Do not silently treat the additional file conditions as irrelevant. [MAQAM](https://github.com/CAMeL-Lab/MAQAM-Quranic-Corpus#license) is an alternative candidate with explicit annotations/code distinctions; inspect the chosen release and upstream text conditions.

[OpenITI's inspected release](https://zenodo.org/records/17767721) is noncommercial/share-alike; isolate it from unrestricted data exports and review the planned use. [Sunnah.com](https://sunnah.com/about) prohibits scraping and mass reproduction; evaluate its [developer access](https://sunnah.com/developers) separately. [Al-Mizan](https://almizan.org/copyright/) is an outbound-link source for v1; do not feed commentary into the application's database, embeddings or AI retrieval without permission. [Al-Islam.org](https://al-islam.org/) requires per-work clearance. The detailed status for every candidate is in the CSV registers.

## Import contract

1. The importer accepts an explicitly selected local artifact plus signed acquisition manifest. It never scrapes a whole site because it appeared in a source list.
2. Store original bytes and notices unchanged in controlled storage; verify the hash before and after processing. Preserve original text code points. Keep derived search keys, parsed fields and editorial normalization as labeled layers.
3. Use a deterministic importer version and idempotency key `(source_id, edition_id, release_hash, importer_version)`. Quarantine errors, duplicates, missing pages, unexpected counts and malformed Arabic rather than guessing repairs.
4. Produce a dry-run report: counts, sample comparisons, alignment failures, duplicate groups, unresolved references, rights exclusions and source-level attribution. A designated human verifies Quran integrity; relevant specialists verify annotation and historical content.
5. Create source passages with stable edition-specific locators. Link claim support and challenge records to those passages. A page image, Arabic transcription, translation and interpretation remain distinct objects.
6. Only human-approved records enter public read views, search indexes, citations, public API responses and exports. Exports filter both rights and editorial status at query time. Every exported record carries provenance, version and its own applicable license.

No AI service may edit the canonical Quran, create permission evidence, convert a candidate into an approved source, or label a hadith authentic without attributed human scholarship. OCR and AI-generated translations are drafts requiring separate review.

## Citation policy

Display author, work, edition, volume/page or stable local identifier, translator where applicable, publisher/year if known, and a source URL where useful. Citation links must resolve to the claimed passage, not a search result. Preserve alternate numbering and enough context to check the assertion. Separate an author's claimed authenticity from this institution's assessment. Broken URLs do not erase the bibliographic reference.

Register only short necessary excerpts when allowed, and record the permission basis. Do not turn quotation permission into an entitlement to reconstruct an entire copyrighted text through many small passages. Maintain a correction and rights-revocation process that can remove an affected display layer while preserving permitted metadata and an audit record.

## Register maintenance

Use `SOURCE-REGISTER.csv` IDs across work registers and acquisition manifests. Record the actual checked date and exact evidence URL, without implying that every candidate has been inspected to the same depth. Recheck when selecting a version, changing use, enabling a public export, or receiving a rights complaint. No automated outreach or source acquisition was performed for this package.
