import { additions } from "./additional-studies.mjs";
// Bibliographic links and questions only. Research drafts are supplied separately.
const commentary = 'An Enlightening Commentary';
const tafsir = 'Ibn Kathīr · Abridged Tafsir';
const shia = 'Twelver Shia';
const sunni = 'Sunni';
const muslim = 'Ṣaḥīḥ Muslim';
const tirmidhi = 'Jāmiʿ al-Tirmidhī';
const kafi = ['kafi-1-4-64-1', 'Al-Kāfī', shia, 'Thaqalayn', 'Volume 1, book 4, chapter 64, hadith 1', 'https://thaqalayn.com/hadith/1/4/64/1'];
const khumm = ['muslim-2408a', muslim, sunni, 'Sunnah.com', 'Hadith 2408a', 'https://sunnah.com/muslim:2408a'];

function ibnKathir(verse, question) {
  return ['kathir-' + verse.replace(':', '-'), tafsir, sunni, 'Quran.com', 'Commentary on ' + verse,
    'https://quran.com/' + verse + '/tafsirs/en-tafisr-ibn-kathir', question];
}
function light(volume, section, verse, path, question) {
  return ['light-' + verse.replace(':', '-'), commentary, shia, 'Al-Islam.org',
    'Volume ' + volume + ' · ' + section + ' · ' + verse, 'https://al-islam.org/' + path, question];
}
function grammar(surah, ayah, count) {
  const focus = surah === 33;
  const url = focus ? 'https://corpus.quran.com/wordmorphology.jsp?location=(33:33:20)'
    : 'https://corpus.quran.com/treebank.jsp?chapter=' + surah + '&verse=' + ayah;
  return ['grammar-' + surah + '-' + ayah, 'Quranic Arabic Corpus', 'Arabic grammar', 'University of Leeds',
    surah + ':' + ayah + (focus ? ' · word 20 · pronoun' : ' · syntactic treebank · words 1–' + count), url,
    'Which grammatical details help distinguish the speakers and the people addressed?'];
}
export const studies = [
  {
    id: 'straight-path', surah: 1, ayah: 6, question: 'What does it mean to ask for the straight path?',
    scope: 'Read the request for guidance alongside the description of those who receive it in 1:7.',
    references: [
      grammar(1, 6, 3),
      ['muslim-395a', muslim, sunni, 'Sunnah.com', 'Hadith 395a · the final petition', 'https://sunnah.com/muslim:395a', 'Where does the dialogue move from praise to petition?'],
      ['maani-22-3', 'Maʿānī al-akhbār', shia, 'Thaqalayn', 'Book 1 · chapter 22 · hadith 3', 'https://thaqalayn.com/hadith/28/1/22/3', 'How does this report identify the path?'],
      light(1, 'Al-Fātiḥah', '1:6', 'enlightening-commentary-light-holy-quran-vol-1/surah-al-fatiha-chapter-1', 'How does this commentary relate guidance to the Ahl al-Bayt?'),
      ibnKathir('1:6', 'Why would a believer continue to ask for guidance?'),
    ],
  },
  {
    id: 'ayat-al-kursi', surah: 2, ayah: 255, question: 'How do these reports use Ayat al-Kursi?',
    scope: 'Compare which words of Quran 2:255 each report cites and the question those words address.',
    references: [
      grammar(2, 255, 50),
      ibnKathir('2:255', 'How does the commentary introduce the virtues of the verse?'),
      ['reflective-2-255', 'Light of the Quran · Analytical and Reflective Tafsir', shia, 'Al-Islam.org', 'Volume 3 · commentary on 2:253–286 · verse 255 · discussion of kursiyy', 'https://al-islam.org/light-quran-analytical-reflective-tafsir-volume-3/commentary-2nd-chapter-verses-253-286', 'How does the author relate the kursī to sustaining creation?'],
      ['kafi-8-1-143-1', 'Al-Kāfī', shia, 'Thaqalayn', 'Volume 8, book 1, chapter 143, hadith 1',
        'https://thaqalayn.com/hadith/8/1/143/1', 'Which part of the verse appears in the account of Zaynab the perfume seller?'],
      ['muslim-810', muslim, sunni, 'Sunnah.com', 'Hadith 810 · book 6, hadith 313', 'https://sunnah.com/muslim:810', 'How does Ubayy ibn Kaʿb identify the verse in his reply?'],
      ['abudawud-1460', 'Sunan Abī Dāwūd', sunni, 'Sunnah.com', 'Hadith 1460 · book 8, hadith 45', 'https://sunnah.com/abudawud:1460', 'How does this account of Ubayy’s reply compare with the wording in Muslim 810?'],
    ],
  },
  {
    id: 'wilayah', surah: 5, ayah: 55, question: 'Who is described as a walī in this verse?',
    scope: 'Consider the meaning of walī and whether the description of bowing identifies a particular act of charity.',
    references: [
      light(4, 'Section 8', '5:55', 'enlightening-commentary-light-holy-quran-vol-4/section-8-surah-al-maidah-verses-51-56-relation-muslims-their-opponents', 'How does the ring account inform the meaning of guardianship?'),
      ['kafi-1-4-64-4', 'Al-Kāfī', shia, 'Thaqalayn', 'Volume 1 · book 4 · chapter 64 · hadith 4, opening and grading panel', 'https://thaqalayn.com/hadith/1/4/64/4', 'Which part of the account connects authority with Ghadir?'],
      ['tabari-5-55', 'Al-Ṭabarī · Jāmiʿ al-bayān', sunni, 'King Saud University Arabic', '5:55 · reports 12210–12214 and note 77', 'https://quran.ksu.edu.sa/tafseer/tabary/sura5-aya55.html', 'How does al-Suddī combine the ring episode with a collective reading?'],
      ['kathir-ar-5-55', 'Ibn Kathīr · Tafsīr al-Qurʾān al-ʿaẓīm', sunni, 'King Saud University Arabic', '5:55 · Ibn Mardawayh’s route via al-Ḍaḥḥāk and the following comment', 'https://quran.ksu.edu.sa/tafseer/katheer/sura5-aya55.html', 'Which link does Ibn Kathīr challenge?'],
      ['grammar-5-55', 'Quranic Arabic Corpus', 'Arabic grammar', 'University of Leeds', 'Syntactic treebank · 5:55 · words 1–13', 'https://corpus.quran.com/treebank.jsp?chapter=5&verse=55', 'How does the final clause relate to the preceding verbs?'],
      ibnKathir('5:55', 'How does the commentary understand the reference to bowing?'),
    ],
  },
  {
    id: 'purification', surah: 33, ayah: 33, question: 'Who is included in the address to the Household?',
    scope: 'Read the purification clause alongside the surrounding address to the Prophet’s wives and the reports of the cloak.',
    references: [
      grammar(33, 33, 25),
      ['tirmidhi-3787', tirmidhi, sunni, 'Sunnah.com', 'Hadith 3787 · exchange with Umm Salamah', 'https://sunnah.com/tirmidhi:3787', 'Who reports the question about joining the group?'],
      light(14, 'Section 4', '33:33', 'node/29668', 'What argument does the commentary give for a restricted reading?'),
      ibnKathir('33:33', 'How does the surrounding passage shape the scope of the Household?'),
      ['muslim-2424', muslim, sunni, 'Sunnah.com', 'Hadith 2424', 'https://sunnah.com/muslim:2424', 'Who enters the cloak in this report?'],
      [...kafi, 'How is the exchange with Umm Salamah presented?'],
    ],
  },
  {
    id: 'thaqalayn', surah: 4, ayah: 59, question: 'What responsibilities accompany the two weighty trusts?',
    scope: 'Compare the wording about the Book and the Household. Quran 4:59 is a related passage through the argument in Al-Kāfī.',
    references: [
      grammar(4, 59, 28),
      ibnKathir('4:59', 'What limits obedience to a commander?'),
      [...kafi, 'How does the report move from obedience in 4:59 to guidance from the Household?'],
      [...khumm, 'Which instructions accompany the Book and which accompany the Household?'],
      ['tirmidhi-3788', tirmidhi, sunni, 'Sunnah.com', 'Hadith 3788', 'https://sunnah.com/tirmidhi:3788', 'What does this version say about holding fast and separation?'],
    ],
  },
  {
    id: 'mubahilah', surah: 3, ayah: 61, question: 'Who was summoned for the mutual invocation?',
    scope: 'Compare the categories in the verse with the names in the reports and the interpretations of “ourselves”.',
    references: [
      grammar(3, 61, 25),
      ['tirmidhi-2999', tirmidhi, sunni, 'Sunnah.com', 'Hadith 2999 · commentary on 3:61', 'https://sunnah.com/tirmidhi:2999', 'Which narrators also appear in Muslim 2404d?'],
      light(3, 'Section 6', '3:61', 'enlightening-commentary-light-holy-quran-vol-3/section-6-surah-aal-imran-verses-55-64-promise-rescue-jesus', 'How does the commentary interpret the place of Imam Ali (peace be upon him)?'),
      ibnKathir('3:61', 'How does the account of Najran relate to the preceding discussion of Jesus (peace be upon him)?'),
      ['muslim-2404d', muslim, sunni, 'Sunnah.com', 'Hadith 2404d · third merit', 'https://sunnah.com/muslim:2404d', 'Which family members does Saʿd name?'],
    ],
  },
  {
    id: 'ghadir-khumm', surah: 5, ayah: 67, question: 'How is the declaration of mawlā understood at Ghadir Khumm?',
    scope: 'Distinguish the location, the wording about mawlā and the proposed connection with the command to convey the message in 5:67.',
    references: [
      grammar(5, 67, 24),
      ['kafi-1-4-64-4', 'Al-Kāfī', shia, 'Thaqalayn', 'Volume 1 · book 4 · chapter 64 · hadith 4, opening and grading panel', 'https://thaqalayn.com/hadith/1/4/64/4', 'How does the account join the command in 5:67 to Ghadir?'],
      light(4, 'Section 10', '5:67', 'enlightening-commentary-light-holy-quran-vol-4/section-10-surah-al-maidah-verses-67-77-christian-deviation-truth', 'How is the command to convey linked to succession?'),
      ibnKathir('5:67', 'How broadly does Ibn Kathīr understand the command?'),
      [...khumm, 'What does this report explicitly locate at Khumm?'],
      ['tirmidhi-3713', tirmidhi, sunni, 'Sunnah.com', 'Hadith 3713', 'https://sunnah.com/tirmidhi:3713', 'What wording is preserved in this brief report?'],
    ],
  },
  {
    id: 'manzilah', surah: 20, ayah: 29, question: 'How far does the analogy with Aaron extend?',
    scope: 'Compare the appointment at Tabuk with the wording of the analogy and the prayer in 20:29–32.',
    checked: '2026-12-19',
    references: [
      ['grammar-20-29','Quranic Arabic Corpus','Arabic grammar','University of Leeds','20:29 · word 3','https://corpus.quran.com/wordmorphology.jsp?location=(20:29:3)','What office is requested?'],
      ['bukhari-4416','Ṣaḥīḥ al-Bukhārī',sunni,'Sunnah.com','Hadith 4416 · expedition to Tabuk','https://sunnah.com/bukhari:4416','What prompted the comparison?'],
      ['muslim-2404a',muslim,sunni,'Sunnah.com','Hadith 2404a · report of Saʿd','https://sunnah.com/muslim:2404a','Which exception is explicit?'],
      ['glimpses-manzilah','Glimpses of Shiism in the Musnad of Ibn Hanbal',shia,'Al-Islam.org','Message of Thaqalayn · vol. 6 no. 2 · section 2','https://al-islam.org/message-thaqalayn/vol-6-no-2-winter-2001/glimpses-shiism-musnad-hanbal-kazim-tabatabai/2-hadith-manzila','How is the Medina appointment situated?'],
    ],
  },
  ...additions,
];
