# ADR 0005 · Three-pillar reading edition

December 14, 2026 · Protected preview

The owner requested a reading experience centered on Quran, Mizan and Turath without email login, AI interactions or the editorial workspace. The application exposes reading and search only. Authentication and contribution routes were retired. Archived development components and existing private database records are preserved. Vercel controls access to the deployment independently.

The topic directory supports direct links, English and Arabic aliases, and a shared topic identifier across views. The five verse studies link to their passages. The two report studies identify their Quran connections as related passages.

| Study | Passage | Basis |
| --- | --- | --- |
| The meaning of Ṣirāṭ al-Mustaqīm | 1:6 | Al-Fātiḥah |
| Ayat al-Kursi | 2:255 | Al-Baqarah |
| Wilayah | 5:55 | Al-Māʾidah |
| Purification | 33:33 | Al-Aḥzāb |
| Hadith al-Thaqalayn | 4:59 | Related through [Al-Kāfī 1/4/64/1](https://thaqalayn.com/hadith/1/4/64/1) |
| Mubahilah | 3:61 | Āl ʿImrān |
| Ghadir Khumm | 5:67 | Related through [An Enlightening Commentary, volume 4, section 10](https://al-islam.org/enlightening-commentary-light-holy-quran-vol-4/section-10-surah-al-maidah-verses-67-77-christian-deviation-truth) |

The public seed includes questions and bibliographic metadata for 19 distinct sources used in 21 study references. The same source can illuminate multiple questions. External sites retain the report and commentary texts. Reproduction of those editions requires separate rights checks.

Migration 0006 adds nullable comparison and source notes to the protected preview. The administrator may pass an ignored private JSON file to the staging command. It is keyed by study ID, with a comparison field and one note per reference ID. A metadata-only replay preserves existing notes and withdrawal choices. The reader falls back to the reading question when a note is unavailable. Drafts remain subject to independent human review and cannot become public knowledge via the preview API.
