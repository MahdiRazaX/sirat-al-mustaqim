# Mizan display contract

**December 25, 2026 amendment.** [AI comparison v1](adr/0014-ai-editions.md) publishes documented AI assessments independently of optional human endorsement. Earlier human-only gates below apply to the endorsed collection. Source permissions and Quran integrity remain mandatory.

This maps the enhanced brand vocabulary to the existing qualitative research schema. It does not change the methodology or add scoring. The stored `mizanAssessment.finding` and review state remain authoritative; display labels never authorize publication.

| Stored finding / context | Reader label | Graphic / rule |
|---|---|---|
| supports_shia_position, released | Favours the Shia position | Direction reflects this particular approved proposition only |
| supports_sunni_position, released | Favours the Sunni position | Same styling and label weight as Shia |
| inconclusive, released | Inconclusive | Approved finding, neutral graphic if used |
| common_ground, released | Common ground | Separate non-directional state |
| insufficient_evidence, released | Insufficient evidence | Separate state; no verdict invented |
| pending_review, or any unreleased revision | Pending scholarly review | Neutral beam or no scale; never imply approved inconclusiveness |
| comparison is mixed / intra-tradition disagreement | Multiple positions | Context panel with named positions, not a new assessment enum |

The brand library also reserves “Strongly supports the Shia position” and “Strongly supports the Sunni position.” These labels are disabled until qualified humans ratify a qualitative strength policy and a reviewed data representation. Do not derive them from narration counts, animation angles, array positions, model confidence, public votes or ad hoc weights. A future implementation must add explicit reviewed strength provenance through an ADR/schema update before enabling them.

`mizan.directional` is an ordered inventory of label vocabulary, never an index-to-score mapping. Current machine-to-label defaults are in the token file. The interface always shows proposition, methodology version, review state, evidence matrix, limitations, dissent and source links. The scale is an instrument within a finding, never the institution's logo.

Stored evidence relations remain `supports`, `challenges`, `context`, `mentions`. “Contextual” is wording for `context`. “Unresolved” is uncertainty/review metadata. R01–R04 and C01–C07 remain separate classification/coverage systems. Preserve a scope/date on coverage; external-source presence is a separately sourced facet, not evidence strength.

Acceptance: a pending revision and a released inconclusive finding show different explicit labels; both sides have equal typography/color; no value -2..2 or percentage is produced; a strong label cannot render while disabled; mixed positions do not silently replace a stored approved finding.
