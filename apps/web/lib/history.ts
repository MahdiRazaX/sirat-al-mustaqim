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
];
export const events=[
  ["622","Migration to Medina","Abū Bakr accompanies the Prophet from Mecca to Medina.",["muhammad","abu-bakr"],"succession"],
  ["632","Return from the Farewell Pilgrimage","The meaning of the declaration at Ghadir Khumm is contested. Compare what the reports establish about authority.",["muhammad","ali"],"ghadir-khumm"],
  ["632","The succession question","The Prophet dies. Reports distinguish a pledge at Saqifah from the subsequent public pledge.",["muhammad","abu-bakr","umar"],"saqifah"],
  ["634","Change of leadership","ʿUmar succeeds Abū Bakr as caliph.",["abu-bakr","umar"],"succession"],
  ["644","The next caliphate","ʿUmar is assassinated. ʿUthmān’s caliphate begins.",["umar","uthman"],"succession"],
  ["656","ʿAlī becomes caliph","Following the killing of ʿUthmān, ʿAlī is chosen as caliph.",["uthman","ali"],"imamate"],
  ["657","Ṣiffīn","The armies of ʿAlī and Muʿāwiyah confront one another without a decisive military outcome.",["ali","muawiyah"],"imamate"],
  ["658","Nahrawān","ʿAlī confronts the Khārijites at Nahrawān.",["ali"],"imamate"],
  ["661","Kufa and the succession","ʿAlī is killed in Kufa. Al-Ḥasan relinquishes his claim and Muʿāwiyah takes office.",["ali","hasan","muawiyah"],"succession"],
  ["680","Karbala","Muʿāwiyah’s rule ends. Yazīd succeeds him. Al-Ḥusayn is killed at Karbala.",["muawiyah","husayn"],"purification"],
] as const;
