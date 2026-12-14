# Tanzil Uthmani source acquisition

December 14, 2026 · Actual source artifact acquired · Named human verification pending

The selected official Tanzil Uthmani v1.1 export is present in ignored private quarantine. The owner’s later request to connect the database and provide the content authorizes its use in the protected Development/Preview database and reader. That source-verification preview remains free and without advertising, preserves the exact text, and includes upstream attribution and notices. This is separate from canonical activation, independent verification of every Quranic code point, scholarly publication or public Git repository distribution of the corpus. The original acquisition manifest remains an unchanged historical record; its earlier local-only use note does not override the later owner request.

## Artifact and evidence

| Item | Observed value |
|---|---|
| Source | [Official Tanzil download](https://tanzil.net/download/) |
| Upstream label | Tanzil Quran Text (Uthmani, Version 1.1) |
| Release date | February 12, 2021, per [official updates](https://tanzil.net/updates/) |
| Local original | `data/quarantine/tanzil-uthmani-v1.1/quran-uthmani-v1.1.txt` |
| Acquired | `2026-12-14T06:28:19.790372+00:00` |
| Bytes | 1,396,087 |
| SHA-256 | `6933e133dd56db778c801bf738848454e43648105a151e8d84d86a7cae39ec5f` |
| Format | Strict UTF-8; numbered text export, `surah|ayah|text`; comment notice retained |
| Structural inventory | 114 surahs; 6,236 distinct verse records |
| Canonical approval | None; `humanIntegrityApprovals` is empty |

The same ignored directory contains `acquisition-manifest.json`, `retrieval-records.json`, `structural-verification.json`, `upstream-notice.txt`, and exact saved `download-form.html`, `text-license.html` and `text-updates.html` evidence. The later `rights-supplement.json` records the protected free-preview use and exact saved `faq.html` evidence without modifying the acquisition manifest. The manifest records each evidence digest, original response filename, URL, time and HTTP metadata. No Git commit contains the raw text.

## Exact download selection

The official form was inspected before acquisition. Its action is `/pub/download/index.php` with no `method` attribute, so its native request is GET. This acquisition used those observed successful controls:

```text
quranType=uthmani
outType=txt-2
marks=true
sajdah=true
tatweel=true
agree=true
```

`rub` and `stanween` were unchecked and omitted. The [exact selected download URL](https://tanzil.net/pub/download/index.php?quranType=uthmani&outType=txt-2&marks=true&sajdah=true&tatweel=true&agree=true) returned HTTP 200 with attachment filename `quran-uthmani.txt`. The raw response was saved without modification. The endpoint is mutable: the saved SHA-256 pins this specific export, including its notice, not every artifact bearing the version label.

## Rights conditions and display

Tanzil's [text-specific license](https://tanzil.net/docs/Text_License) identifies CC BY 3.0 and permits verbatim distribution and website/application use. The text must remain unchanged; identify Tanzil, link its source, retain the full copyright notice and reproduce that notice appropriately in substantial derived/containing files. The raw footer and separately extracted notice remain available. The downloaded footer says 2007–2026; the saved license page says 2007–2021. Neither original was edited to reconcile those years.

A source preview must show Tanzil Project / Uthmani v1.1, link the source, updates and license, retain access to the complete upstream notice, and disclose: **“Source verification preview — named human Quran verification pending. Not an approved canonical corpus or scholarly release.”** The [official FAQ](https://tanzil.net/docs/FAQ), under “For Developers,” describes resources as available for noncommercial purposes. Its original HTML was saved on December 14, 2026: 19,081 bytes, SHA-256 `b5d29a6375a93e7198fde02bd5760741950fbb4b6f222e2b2bdd05a0f47b7436`. The current free, no-advertising protected preview follows that broad condition alongside the text-specific verbatim terms. Do not extend the selected text’s permission to translations, commentary or other resources. Canonical integrity approval remains a separate named-human gate; no such approval record was fabricated.

## Validation and next gate

The structural inspection strictly decoded UTF-8, found the upstream version/notice header, rejected malformed rows, and checked nonempty original text, unique ordered references, consecutive ayah numbers within every surah and the surah inventory 1–114. It measured the verse count from these actual bytes. No normalization was applied. The original source stores introductory basmalah text within several first-ayah fields; preserve those fields exactly and do not synthesize separate ayah-zero records. No canonical tokenization, morphology or scholarly word count was established.

These checks demonstrate file structure and provenance. They do not replace independent source-to-source text comparison, Arabic rendering review, numbering/convention review or a designated human Quran verifier. Application import must preserve this hash, the original code points and all source notices, maintain the pending status, and keep the staging/source-preview projection distinct from approved public knowledge. Activation still requires a named human decision bound to the exact artifact and validation report.
