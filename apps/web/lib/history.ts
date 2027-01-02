export const chronology="https://www.iranicaonline.org/articles/chronology-of-iranian-history-part-1/";
export const people=[
  {id:"muhammad",name:"Prophet Muḥammad (peace and blessings be upon him and his family)",short:"Prophet Muḥammad",bio:"The migration from Mecca to Medina in 622 marks a change of setting for his community. His death in 632 raised the question of how authority would pass to the next leader.",years:"622, 632",topics:["succession","ghadir-khumm","thaqalayn"]},
  {id:"ali",name:"Imam ʿAlī ibn Abī Ṭālib (peace be upon him)",short:"ʿAlī",bio:"A cousin and son-in-law of the Prophet, ʿAlī is the first Imam in Twelver belief. His caliphate began in 656. His conflict with Muʿāwiyah at Ṣiffīn and his death in Kufa frame the later discussion of his political authority.",years:"632, 656, 657, 661",topics:["wilayah","ghadir-khumm","manzilah","imamate"]},
  {id:"abu-bakr",name:"Abū Bakr",short:"Abū Bakr",bio:"Abū Bakr accompanied the Prophet on the migration to Medina. He became caliph in 632 and held office until 634. Reports of the meeting at Saqifah and the subsequent public pledge raise different questions about consultation.",years:"622, 632–634",topics:["saqifah","fadak"],report:"7219"},
  {id:"umar",name:"ʿUmar ibn al-Khaṭṭāb",short:"ʿUmar",bio:"ʿUmar became caliph in 634. His retrospective account of the pledge at Saqifah is an important witness to the earlier gathering. His caliphate ended with his assassination in 644.",years:"634, 644",topics:["saqifah","succession"],report:"6830"},
  {id:"uthman",name:"ʿUthmān ibn ʿAffān",short:"ʿUthmān",bio:"ʿUthmān held the caliphate from 644 to 656. Disagreement over the response to his killing shaped the conflicts that followed ʿAlī’s accession.",years:"644–656, 657",topics:["saqifah","succession"]},
  {id:"hasan",name:"Imam al-Ḥasan ibn ʿAlī (peace be upon him)",short:"al-Ḥasan",bio:"The elder son of ʿAlī, al-Ḥasan appears in the account of the Prophet’s household. In 661 he relinquished his claim to rule in favour of Muʿāwiyah. The distinction between political rule and religious rank matters when reading these accounts together.",years:"661",topics:["purification","mubahilah"],muslim:"2424"},
  {id:"husayn",name:"Imam al-Ḥusayn ibn ʿAlī (peace be upon him)",short:"al-Ḥusayn",bio:"Al-Ḥusayn, son of ʿAlī, appears with al-Ḥasan in the account of the cloak. He was killed at Karbala in 680. The family report and the historical account address different questions about membership and succession.",years:"680",topics:["purification","mubahilah"],muslim:"2424"},
  {id:"muawiyah",name:"Muʿāwiyah ibn Abī Sufyān",short:"Muʿāwiyah",bio:"Muʿāwiyah opposed ʿAlī at Ṣiffīn. He assumed the caliphate in 661 and ruled until 680. The settlement with al-Ḥasan marks a change from the earlier military confrontation.",years:"657, 661, 680",topics:["imamate","succession"]},
  {id:"fatima",name:"Fāṭimah al-Zahrāʾ (peace be upon her)",short:"Fāṭimah",bio:"The Prophet’s daughter and the wife of Imam ʿAlī, Fāṭimah challenged the treatment of property after her father’s death. The accounts of Fadak raise separate questions about possession during his life and inheritance after his death.",years:"632",topics:["fadak","purification","mubahilah"],report:"4240",muslim:"2424"},
  {id:"aisha",name:"ʿĀʾishah bint Abī Bakr",short:"ʿĀʾishah",bio:"A wife of the Prophet and daughter of Abū Bakr, ʿĀʾishah transmits the account of Fāṭimah’s inheritance request. In 656 she travelled towards Basra with Ṭalḥah and al-Zubayr. The account of that journey in Bukhārī 7100 comes from Kufa.",years:"632, 656",topics:["fadak","purification","context-33-6"],report:"7100",muslim:"1759a"},
];

// Keep existing public fragments stable when inserting events into the chronology.
export const events=[
  ["622","Migration to Medina","Abū Bakr accompanies the Prophet from Mecca to Medina.",["muhammad","abu-bakr"],"succession","event-0","migration"],
  ["632","Return from the Farewell Pilgrimage","The meaning of the declaration at Ghadir Khumm is contested. Compare what the reports establish about authority.",["muhammad","ali"],"ghadir-khumm","event-1","ghadir"],
  ["632","Saqifah and the public pledge","The Prophet dies. Reports distinguish a pledge at Saqifah from the subsequent public pledge.",["muhammad","abu-bakr","umar","ali"],"saqifah","event-2","saqifah"],
  ["632","The dispute over Fadak","After the Prophet’s death, Fāṭimah contests the administration of Fadak. Accounts of an earlier gift raise a separate question about who owned the land before his death.",["fatima","abu-bakr","ali","aisha","muhammad"],"fadak","event-fadak","fadak"],
  ["634","Change of leadership","ʿUmar succeeds Abū Bakr as caliph.",["abu-bakr","umar"],"succession","event-3","succession-634"],
  ["644","The next caliphate","Abū Luʾluʾa attacks ʿUmar, who dies of his wounds. The caliph’s son later kills Hormozān after accusing him of involvement. The accusation does not establish complicity. ʿUthmān succeeds ʿUmar.",["umar","uthman"],"succession","event-4","council-644"],
  ["656","ʿAlī becomes caliph","Following the killing of ʿUthmān, ʿAlī is chosen as caliph.",["uthman","ali"],"imamate","event-5","accession-656"],
  ["656","Jamal · The Battle of the Camel","ʿĀʾishah, Ṭalḥah and al-Zubayr go to Basra. ʿAlī seeks support in Kufa. His forces prevail near Basra.",["ali","aisha","hasan"],"context-33-6","event-jamal","jamal"],
  ["657","Ṣiffīn","The armies of ʿAlī and Muʿāwiyah meet late in 36 AH. The main fighting follows in Ṣafar 37 AH. Both dates fall in 657 CE. The sources give different dates for these stages of the same confrontation.",["ali","muawiyah"],"imamate","event-6","siffin"],
  ["658","Nahrawān","ʿAlī confronts the Khārijites at Nahrawān.",["ali"],"imamate","event-7","nahrawan"],
  ["661","Kufa and the succession","Following ʿAlī’s death in Kufa, al-Ḥasan receives the pledge. Later in 661 he reaches an agreement with Muʿāwiyah. The agreement and its public confirmation are separate moments in the account.",["ali","hasan","muawiyah"],"succession","event-8","settlement-661"],
  ["680","Karbala","Muʿāwiyah’s rule ends. Yazīd succeeds him. Al-Ḥusayn is killed at Karbala.",["muawiyah","husayn"],"purification","event-9","karbala"],
] as const;

export const historicalLinks = (topic:string) => events.filter(e=>e[6] && e[4]===topic);


export type TimelineSubject={id:string;label:string;personId?:string};
const personSubject=(id:string,label=people.find(p=>p.id===id)?.short??id):TimelineSubject=>({id,label,personId:id});
const namedSubject=(id:string,label:string):TimelineSubject=>({id,label});

// Subjects are kept separate from biography records: a named historical actor may
// be linked in an event without implying that this collection has a full life story.
export const timelineSubjects:Record<string,TimelineSubject[]>={
  "event-0":[personSubject("muhammad"),personSubject("abu-bakr")],
  "event-1":[personSubject("muhammad"),personSubject("ali")],
  "event-2":[personSubject("muhammad"),personSubject("abu-bakr"),personSubject("umar"),personSubject("ali")],
  "event-fadak":[personSubject("muhammad"),personSubject("fatima"),personSubject("abu-bakr"),personSubject("ali"),personSubject("aisha")],
  "event-3":[personSubject("abu-bakr"),personSubject("umar")],
  "event-4":[namedSubject("abu-lulu-a","Abū Luʾluʾa"),personSubject("umar"),namedSubject("hormozan","Hormozān"),personSubject("uthman")],
  "event-5":[personSubject("uthman"),personSubject("ali")],
  "event-jamal":[personSubject("aisha"),namedSubject("talha","Ṭalḥah"),namedSubject("zubayr","al-Zubayr"),personSubject("ali")],
  "event-6":[personSubject("ali"),personSubject("muawiyah")],
  "event-7":[personSubject("ali"),namedSubject("kharijites","the Khārijites")],
  "event-8":[personSubject("ali"),personSubject("hasan"),personSubject("muawiyah")],
  "event-9":[personSubject("muawiyah"),namedSubject("yazid","Yazīd"),personSubject("husayn")]
};

// Provenance labels are about each linked proposition, not a claim that the Quran
// itself names every historical actor or that a thematic reference is a report.
export const historicalVerseRefs:Record<string,{ref:string;relation:string}> = {
 "event-0":{ref:"9:40",relation:"Quranic episode; the companion is not named"},
 "event-1":{ref:"5:67",relation:"Disputed transmitted exegetical association"},
 "event-2":{ref:"42:38",relation:"Editorial ethical context"},
 "event-fadak":{ref:"17:26",relation:"Disputed transmitted exegetical association"},
 "event-3":{ref:"42:38",relation:"Editorial ethical context"},
 "event-4":{ref:"4:58",relation:"Editorial ethical context"},
 "event-5":{ref:"28:83",relation:"Citation in attributed Nahj al-Balāghah sermon 3"},
 "event-jamal":{ref:"33:6",relation:"Editorial context for standing of the Prophet’s wives"},
 "event-6":{ref:"49:9",relation:"Editorial ethical context"},
 "event-7":{ref:"4:59",relation:"Citation in attributed Nahj al-Balāghah sermon 125"},
 "event-8":{ref:"49:9",relation:"Editorial ethical context"},
 "event-9":{ref:"3:169",relation:"Editorial theological context"}
};
