# ADR 0009 · Independent Turath readings

A letter, catalogue record or compiler’s preface can be read independently of a comparative proposition. Migration 0011 keeps these drafts separate from verse studies and Mizan assessments. A related study is optional. Hiding a study removes its backlink without removing a separately visible reading.

The preview API returns only explicitly visible records with a fixed pending review label. The web role can execute the projection but cannot select or change the underlying records. No release workflow consumes this table. Identical identifiers are skipped by the staging script, including withdrawn records. This protects manual withdrawal during a replay.

Source links point to the edition or holding institution. Summary and limitations are private draft fields. The text of the edition, translations, manuscript scans and transcriptions stay outside the application. The catalogue distinguishes independent records from the 76 study source locators. An independent record has no recorded grade and is excluded when a named tradition or attributed assessment is selected.
