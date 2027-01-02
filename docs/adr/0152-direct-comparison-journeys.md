# ADR 0152 — Direct comparison journeys for prayer, divine uniqueness and household address

- Date: 2027-01-02
- Status: accepted for the draft integration candidate only; not a production verification.

## Decision

Add fifteen distinct guided checkpoints to the existing study catalogue, making 71/100 studies reachable through 16 journeys in the candidate. The remaining 29 require their own evidence checkpoints. The new paths are Prayer and guidance (1:5–7, 2:186, 20:109); Divine uniqueness (2:255, 42:11, 3:59, 3:64, 2:177); Household and audience (33:32, 33:34, 33:6, 26:214–215). Every checkpoint uses an existing study ID and existing verse reading, provides two individually inspected commentary locators, a source-specific difference, an inferential limit and a reader question. Existing research dossiers and verse return navigation are reused.

All commentary locators and checking date are recorded in the checkpoint module. KSU Arabic Ibn Kathīr links are used where accessible; Quran.com English abridgement is explicitly identified for 1:6, 2:186, 2:255 and 33:32. The KSU Arabic 26:215 page contains the wider 26:214–220 discussion, including both public warning and family gathering reports. Nūr on 26:214 and 26:215 displays the same 26:214–217 commentary; count this as a shared pair of readings, not additional independent reports. In particular, the family-meal traditions are not absent from Ibn Kathīr, and the restricted wording about succession in the family must not be turned into an uncontested appointment to general rule. The longer version cites an unidentified intermediary, which is not a grade of every route. The 2:255 attribution to Ibn ʿAbbās and al-Ḥākim's reported judgment are taken from the commentary rather than independently re-grading its chain. These reading exercises are original editorial analysis, not human scholarly verification.

## Validation and release

Unit tests cover every study ID, verse, two locators and reciprocal route; new assertions cover the distinctions above. Responsive navigation checks at 390 and 1440 pixels cover each new path, dossier, verse link and next checkpoint. No Quran wording, licensed data, source permission, feed entry, report grade, Mizan assessment or public score is changed. No score promotion before protected preview, actual populated-reader flows, all 100 assessments and production verification under ADR 0044. The existing Vercel deployment quota prevents that verification at the time of the decision.
