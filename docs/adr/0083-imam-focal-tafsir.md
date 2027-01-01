# 0083 — Eight Imam focal passages in the verse reader

Date: 2027-01-01. Status: accepted for implementation; independent scholarly review pending.

## Decision

Keep the 87 existing verse notes and all 77 in-context supplemental audits intact. Add eight standalone comparative readings (95 total) rather than eight new Mizan dossiers or supplemental catalogue entries. The existing public collection remains 100 studies. The source is `apps/web/lib/imam-tafsir-readings.json`. Each new note has a focal Ibn Kathīr and Nūr al-Qurʾān comparison, edition-specific source links, a limit and a link to its relevant Imam reading and biography. Add a distinct subject in the tafsir index and direct links from the relevant Imam sections. These are contextual analyses, not evidence that every verse predicts an Imam.

| Verse | Focal comparison and boundary |
|---|---|
| 58:12 | Charity before counsel and relief in 58:13; Mujāhid's shared route compared with the different affordability question in Tirmidhī 3300 (compiler ḥasan gharīb, Darussalam ḍaʿīf). |
| 3:134 | Restraint and pardon; al-Amālī session 36 report 15 Arabic introduction compared to the English; Bukhārī 6114 independent ethical teaching, not an eyewitness of the encounter. |
| 39:18 | Listening and acting; al-Kāfī 1/1/0/12 with unnamed intermediaries, Majlisī mursal (Mirʾāt 1:38); Arabic/English outward-guide list difference. |
| 2:164 | Signs supporting divine oneness; same Hishām discourse, not a second route. |
| 19:12 | Yaḥyā's childhood judgement; al-Kāfī 1/4/91/7 and 1/4/122/3 share the Muʿallā route (Mirʾāt 4:249 and 6:100). Age-forty phrase is 46:15, not a second 12:22 citation. |
| 41:17 | Guidance offered and refused; Arabic Tuḥaf al-ʿuqūl pp. 469, 486 (attributed letter, no opening chain); distinction from comprehensive free-will doctrine. |
| 18:19 | Discretion of cave companions; editorial analogy only, Kamāl al-dīn 39/2/40/16; al-Kāfī 1/4/76/1 names no successor in the notice and has a disputed grade. |
| 11:46 | Kinship vs rescue promise; Kamāl al-dīn 39/2/43/4 is a later attributed reply, not prediction or identification. |

The two direct English commentary editions are read at the focal verses, with the Sunni abridgement identified as such. The Nūr Al-Islam.org links and Thaqalayn verse displays are alternate access paths for the same commentary, not independent witnesses. The case-specific Arabic report pages were examined; exact renderings, attribution and grades remain limited to their named digital displays. No full corpus, copyrighted translation, new collection permission or scholarly endorsement is published. Independent printed-edition collation and additional independent evidence remain open. The eight notes do not materially raise the all-Quran coverage mark by themselves (95 of 6,236; this is not a complete verse commentary). Existing supplemental audited count is 77/77, not the stale 10/77 handoff.

## Verification

Unit: 95 distinct close readings, original 87 intact, all 100 Mizan dossiers and existing supplemental audits unchanged; exact source locators, counterpart links and key evidentiary limits. Browser: index/group, Arabic-digit search, Imam entry and return links at 320/390/1280/1440; populated-verse assertions enabled when licensed edition available. Empty-edition CI must not be mistaken for the production reader. The original licensed snapshot remains within the existing authorized Vercel release procedure (ADR 0044); only public app files are candidates for release. Confirm protected preview, unchanged 100 assessments and populated Quran before promotion. No feed changes.
