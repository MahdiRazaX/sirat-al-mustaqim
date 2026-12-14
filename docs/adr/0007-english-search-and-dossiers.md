# 0007 · English search and linked evidence dossiers

Accepted for the protected development edition on December 14, 2026.

## Translation search

Migration 0008 exposes a read-only function to the restricted API role. It follows the selected translation of the active preview import. Removing the selection removes access through search. Only visible studies attached to the exact verse and import contribute links. No thematic match is promoted to a citation.

The function compares lowercase English words, treating punctuation as separators. All words can occur in any order. Phrase mode requires contiguous words in order. No stemming, ranking, user-supplied patterns or external search service are involved. Results use canonical verse order, ten complete translations per page. The UI checks the edition fingerprint, shows translator and license links, and keeps the study notes separate. Requests are subject to the preview gate and private no-store policy.

The 6,236-row search runs without a persistent text index. Revisit a derived index if the number of editions or measured request latency requires it. A new edition requires a rights decision, fingerprint update and repeat of the alignment and withdrawal tests.

## Evidence and heritage

A private reading guide can carry a structured dossier with a proposition, counterargument, further test, chronology, setting, dependency note, collections and one reason for each source relation. Staging can append this to an otherwise identical draft. It rejects conflicting replays. Supplied verdicts and scores never enter the typed guide. A citation discussed in several studies keeps a single source identity with a separate explanation for each proposition.

The current projection can only display pending review. The interface keeps code definitions separate from actual case assignments. Published findings would require a separately authorized, independently reviewed release projection. Official classifications, earliest surviving witnesses, manuscript dates and full coverage reviews are outstanding. The archive filters selected sources by collection, source tradition and presence of an attributed assessment. It does not compare grading traditions on a single ladder.
