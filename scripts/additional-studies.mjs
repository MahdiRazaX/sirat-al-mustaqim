// Source locators and reading questions only. The drafts remain private.
const reports = {
  bukhari: 'Ṣaḥīḥ al-Bukhārī', muslim: 'Ṣaḥīḥ Muslim', abudawud: 'Sunan Abī Dāwūd'
};
function witness(id) {
  if (id === 'kafi-80') return [id, 'Al-Kāfī', 'Twelver Shia', 'Thaqalayn', 'Volume 1 · book 4 · chapter 80 · hadith 1', 'https://thaqalayn.com/hadith/1/4/80/1', 'What does the account say about persistence during absence?'];
  const [work, number] = id.split('-');
  return [id, reports[work], 'Sunni', 'Sunnah.com', 'Hadith ' + number, 'https://sunnah.com/' + work + ':' + number, 'Which part of the question does this report address?'];
}
const rows = [
  ['saqifah',42,38,7,'How was consultation understood at Saqifah?', 'bukhari-6830','bukhari-7218'],
  ['fadak',27,16,1,'Which sense of inheritance bears on the dispute over Fadak?', 'bukhari-4240','muslim-1759a'],
  ['imamate',2,124,0,'What does Abraham’s appointment establish about leadership?'],
  ['succession',26,214,1,'What do the accounts of the family summons establish about succession?', 'bukhari-4770','muslim-2387'],
  ['twelve-successors',5,12,0,'Do the reports of twelve rulers identify a specific line of successors?', 'muslim-1821a','bukhari-7222'],
  ['divine-justice',4,40,0,'How can perfect justice coexist with a multiplied reward?', 'muslim-2577a'],
  ['infallibility',53,3,0,'How far does the protection of prophetic speech extend?', 'abudawud-3646'],
  ['occultation',28,5,10,'How is the promise to the oppressed connected to the Mahdi?', 'abudawud-4284','kafi-80']
];
export const additions = rows.map(([id,surah,ayah,word,question,...ids])=>{
  const verse = surah + ':' + ayah;
  return {id,surah,ayah,question,checked:'2026-12-19',scope:'Read Quran '+verse+' in context and compare the named accounts and interpretations.',
    references:[
      ['nur-'+id,'Tafsīr Nūr al-Qurʾān','Twelver Shia','Thaqalayn','Commentary on '+verse,'https://thaqalayn.com/quran/'+surah+'/'+ayah,'How does this commentary apply the passage?'],
      ['kathir-'+id,'Ibn Kathīr · Abridged Tafsir','Sunni','Quran.com','Commentary on '+verse,'https://quran.com/'+verse+'/tafsirs/en-tafisr-ibn-kathir','How is the immediate context interpreted?'],
      ['grammar-'+id,'Quranic Arabic Corpus','Arabic grammar','University of Leeds',verse+(word?' · word '+word:' · syntax'),word?'https://corpus.quran.com/wordmorphology.jsp?location=('+verse+':'+word+')':'https://corpus.quran.com/treebank.jsp?chapter='+surah+'&verse='+ayah,'Which words carry the argument?'],
      ...ids.map(witness)
    ]};
});
