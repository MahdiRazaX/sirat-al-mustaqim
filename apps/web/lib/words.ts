import notes from "./word-notes.json";
import {keyOf, type VerseRow, type TextIndex} from "./text-study";

export type WordNote = {
  verse:string; form:string; root:string; gloss:string; grammar:string;
  parallel:string; reading:string; deep?:string;
};
export const notesById=new Map<string,WordNote>(Object.entries(notes));
export const mainWords=[
  ["mubahilah","Anfusanā","Ourselves","Mubāhalah"],
  ["purification","Ahl al-bayt","The household","Purification"],
  ["rijs","Rijs","Impurity","Purification"],
  ["wilayah","Walī","Guardian or ally","Wilāyah"],
  ["mawla","Mawlā","Patron or protector","Ghadīr"],
  ["obedience-scope","Ulī al-amr","Holders of authority","Obedience"],
  ["context-2-30","Khalīfah","Successor or deputy","Leadership"],
  ["jaail","Jāʿil","One who appoints","Divine choice"],
  ["imamate","Imām","Leader","Abraham"],
  ["religion-promise","Li-yuẓhirahu","To make it prevail","The promised outcome"],
  ["saqifah","Shūrā","Consultation","Saqīfah"],
  ["context-16-44","Li-tubayyina","So that you explain","Revelation and guidance"],
  ["context-21-73","Yahdūna","They guide","Leadership by command"],
  ["context-32-24","Ṣabarū","They persevered","Leadership and patience"],
  ["fadak","Waritha","Inherited","Fāṭimah and Fadak"],
  ["context-19-6","Yarithunī","He will inherit from me","Zechariah’s prayer"],
  ["manzilah","Wazīr","Minister or assistant","The rank report"],
  ["twelve-successors","Naqīb","Representative","Twelve successors"],
  ["kufa-letters","Fatabayyanū","Verify","News and testimony"],
  ["siffin-responsibility","Baghat","It transgressed","Responsibility and reconciliation"],
  ["selective-return","Fawj","A group","The selective gathering"],
  ["companions-choice","Ṣadaqū","They were true","Covenant and conduct"],
  ["context-4-135","Bi-l-qisṭ","With justice","Impartial testimony"],
  ["context-5-8","Taʿdilū","You act justly","Justice despite hostility"],
  ["context-20-109","Adhina","Gave permission","Intercession"],
  ["context-42-11","Kamithlihi","Like Him","Incomparability"],
  ["ayat-al-kursi","Kursiyyuhu","His kursī","Divine knowledge and scope"],
  ["context-5-99","Al-balāgh","Delivery of the message","Proclamation"],
  ["last-document", "Fa-uktubūhu", "Then write it down", "Documentation"],
  ["temporary-marriage", "Istamtaʿtum", "You benefited", "Marriage"],
  ["khums-gains", "Ghanimtum", "You acquired", "Gains"],
  ["food-scripture", "Wa-ṭaʿāmu", "And the food", "Scriptural communities"],
  ["divorce-home", "Tukhrijūhunna", "You expel them", "Divorce"],
  ["oath-expiation", "Yajid", "Finds the means", "Oaths"],
  ["hour-knowledge", "ʿIlmuhā", "Knowledge of it", "The Hour"],
  ["reappearance-date", "Baghtatan", "Suddenly", "Reappearance"],
  ["jesus-death", "Mawtihi", "His death", "Jesus"],
  ["jesus-sign", "Lil-sāʿati", "For the Hour", "Jesus"],
  ["yazid-pledge", "Yubāyiʿūnaka", "They pledge to you", "Allegiance"],
  ["mahdi-name", "Li-ābāʾihim", "By their fathers", "Attribution"],
  ["context-28-4", "Yastaḍʿifu", "He oppresses", "Oppression"],
  ["route-blocked", "Mustaḍʿafīna", "Under constraint", "Migration"],
  ["divine-justice", "Yaẓlimu", "Does injustice", "Justice"],
  ["straight-path", "Mustaqīm", "Straight, upright", "The opening prayer"],
  ["context-1-5", "Nastaʿīn", "We seek help", "The opening prayer"],
  ["context-1-7", "Anʿamta", "You bestowed favour", "The opening prayer"],
  ["context-2-177", "Al-birr", "Righteousness", "Faith and conduct"],
  ["context-2-186", "Qarīb", "Near", "Supplication"],
  ["context-3-159", "Wa-shāwirhum", "Consult them", "Deliberation"],
  ["context-4-58", "Taḥkumū", "You judge", "Trust and judgment"],
  ["context-4-83", "Yastanbiṭūnahu", "They infer it", "Verification"],
  ["context-24-55", "Layastakhlifannahum", "He will grant succession", "Promise and fulfilment"],
  ["succession", "Wa-andhir", "Warn", "The kin summons"],
  ["context-26-215", "Wa-ikhfiḍ", "Lower", "Compassion and conduct"],
  ["context-53-4", "Yūḥā", "Is revealed", "Prophetic speech"],
  ["thaqalayn", "Aṭīʿū", "Obey", "Authority and obedience"],
  ["ghadir-khumm", "Balligh", "Convey", "Ghadīr and proclamation"],
  ["infallibility", "Yanṭiqu", "Speaks", "Prophetic speech"],
  ["occultation", "Ustuḍʿifū", "Were oppressed", "Deliverance and restoration"],
  ["context-20-30", "Akhī", "My brother", "Aaron and delegated authority"],
  ["context-20-32", "Wa-ashrikhu", "Let him share", "Participation and representation"],
  ["context-3-59", "Kamathali", "Like the example of", "Analogy and Mubahilah"],
  ["context-3-64", "Sawāʾ", "Equitable", "Common terms and religious authority"],
  ["context-33-32", "Nisāʾ al-nabī", "Wives of the Prophet", "Household and ethical address"],
  ["context-33-34", "Wa-udhkur'na", "And remember", "Household and transmission"],
  ["context-33-6", "Ummahātuhum", "Their mothers", "Household and legal analogy"],
  ["context-4-7", "Naṣīb", "A share", "Fadak and inheritance"],
  ["context-5-13", "Naqḍihim", "Their breaking", "Covenant accountability"],
  ["context-5-3", "Akmaltu", "I completed", "Completion and chronology"],
  ["context-5-56", "Yatawalla", "Takes as ally", "Allegiance and consequence"],
  ["context-69-44", "Taqawwala", "False attribution", "Conditional revelation warning"],
  ["context-7-142", "Ukhlufnī", "Take my place", "Aaron’s deputyship"],
  ["prophetic-choice", "Al-amr", "Command or affair", "Delegated authority"],
  ["prayer-leadership", "Al-ṣalāta", "The prayer", "Prayer and responsibility"],
  ["mawla-meaning", "Balligh", "Convey", "Ghadīr wording and occasion"],
  ["two-trusts-words", "Wa-iʿtaṣimū", "Hold firmly", "Book and household"],
  ["household-heirs", "Al-arḥām", "Blood relationships", "Kinship and office"],
  ["delegation-rank", "Wa-anfusanā", "And ourselves", "Mubāhalah and representation"],
  ["pledge-kinship", "Wa-amruhum", "Their affair", "Consultation and recognition"],
  ["aaron-exception", "Ukhlufnī", "Represent me", "Aaron and the exception"],
  ["uhud-pardon", "ʿAfā", "He pardoned", "Pardon and conduct"],
  ["hidden-hypocrisy", "Taʿlamuhum", "You know them", "Disclosure and knowledge"],
  ["civil-conflict", "Al-muʾminīna", "The believers", "Faith and conflict"],
  ["later-believers", "Sabaqūnā", "They preceded us", "Precedence and forgiveness"],
  ["hatib-letter", "Bi-l-mawaddah", "With affection", "Allegiance and conduct"],
  ["slander-burden", "Ik'tasaba", "Earned", "Individual responsibility"],
  ["basra-authority", "Ummahātuhum", "Their mothers", "Status and authority"],
  ["delayed-pledge", "Baynahum", "Among them", "Consultation and chronology"],
  ["successor-precedents", "Shūrā", "Mutual counsel", "Consultation and selection"],
  ["dry-ablution", "Fatayammamū", "Then resort to", "Purification and substitution"],
  ["combined-prayers", "Li-dulūki", "At the sun's decline", "Prayer and time boundaries"],
  ["fasting-dawn", "Al-khayṭu", "The thread", "Figurative expression and dawn"],
  ["travel-prayer", "Taqṣurū", "You shorten", "Travel and fear"],
  ["hurr-prayer", "Faltaqum", "Let a group stand", "Worship and allegiance"],
  ["hurr-return", "Taqnaṭū", "You despair", "Repentance and conduct"],
  ["ashura-eve", "Al-layli", "The night", "Worship and reported purpose"],
  ["water-order", "Shanaʾānu", "Hostility", "Justice despite hostility"],
  ["absence-birth", "Wa-najʿalahum", "And make them", "Promise and birth testimony"],
  ["kufa-court", "Al-bayti", "The house", "Household and testimony"],
  ["mahdi-lineage", "Ahl al-bayt", "The household", "Family and identity"],
  ["earth-inheritance", "Yarithuhā", "Will inherit it", "The promised inheritance"],
  ["wudu-feet", "Wa-arjulakum", "And your feet", "Ablution and Syntax"],
  ["negotiation-terms", "Bi-nabaʾin", "With news", "Verification and reported speech"],
] as const;
export const termPath=(id:string)=>"/dalalah/"+id+"/";
export const primaryFor=(verse:string)=>mainWords.filter(([id])=>notesById.get(id)?.verse===verse);
// Navigation metadata is separate from the pinned evidence note. Altering the
// note itself would invalidate its cumulative dossier, even for a link-only edit.
const extendedLinks:Record<string,string>={
  "context-21-73":"context-21-73","context-32-24":"context-32-24",
  "travel-prayer":"travel-prayer","hurr-prayer":"hurr-prayer","hurr-return":"hurr-return","ashura-eve":"ashura-eve","water-order":"water-order","absence-birth":"absence-birth","kufa-court":"kufa-court","mahdi-lineage":"mahdi-lineage","earth-inheritance":"earth-inheritance","wudu-feet":"wudu-feet","negotiation-terms":"negotiation-terms",
  "aaron-exception":"aaron-exception","uhud-pardon":"uhud-pardon","hidden-hypocrisy":"hidden-hypocrisy","civil-conflict":"civil-conflict","later-believers":"later-believers","hatib-letter":"hatib-letter","slander-burden":"slander-burden","basra-authority":"basra-authority","delayed-pledge":"delayed-pledge","successor-precedents":"successor-precedents","dry-ablution":"dry-ablution","combined-prayers":"combined-prayers","fasting-dawn":"fasting-dawn",
  "context-5-13":"context-5-13","context-5-3":"context-5-3","context-5-56":"context-5-56","context-69-44":"context-69-44","context-7-142":"context-7-142","prophetic-choice":"prophetic-choice","prayer-leadership":"prayer-leadership","mawla-meaning":"mawla-meaning","two-trusts-words":"two-trusts-words","household-heirs":"household-heirs","delegation-rank":"delegation-rank","pledge-kinship":"pledge-kinship",
  "thaqalayn":"thaqalayn","ghadir-khumm":"ghadir-khumm","infallibility":"infallibility","occultation":"occultation","context-20-30":"context-20-30","context-20-32":"context-20-32","context-3-59":"context-3-59","context-3-64":"context-3-64","context-33-32":"context-33-32","context-33-34":"context-33-34","context-33-6":"context-33-6","context-4-7":"context-4-7",
"straight-path":"straight-path","context-1-5":"context-1-5","context-1-7":"context-1-7","context-2-177":"context-2-177","context-2-186":"context-2-186","context-3-159":"context-3-159","context-4-58":"context-4-58","context-4-83":"context-4-83","context-24-55":"context-24-55","succession":"succession","context-26-215":"context-26-215","context-53-4":"context-53-4",
  "last-document":"last-document","temporary-marriage":"temporary-marriage","khums-gains":"khums-gains","food-scripture":"food-scripture","divorce-home":"divorce-home","oath-expiation":"oath-expiation","hour-knowledge":"hour-knowledge","reappearance-date":"reappearance-date","jesus-death":"jesus-death","jesus-sign":"jesus-sign","yazid-pledge":"yazid-pledge","mahdi-name":"mahdi-name","context-28-4":"context-28-4","route-blocked":"route-blocked","divine-justice":"divine-justice",
  fadak:"fadak","context-19-6":"context-19-6",
  manzilah:"manzilah",
  "twelve-successors":"twelve-successors",
  "kufa-letters":"kufa-letters","siffin-responsibility":"siffin-responsibility",
  "selective-return":"selective-return","companions-choice":"companions-choice",
  "context-4-135":"context-4-135","context-5-8":"context-5-8",
  "context-20-109":"context-20-109","context-42-11":"context-42-11",
  "ayat-al-kursi":"ayat-al-kursi","context-5-99":"context-5-99"
};
export const extendedFor=(id:string)=>extendedLinks[id]??notesById.get(id)?.deep;
const also:Record<string,string[]>={mubahilah:["context-3-59"],rijs:["purification"],purification:["context-33-32","context-33-34"],"obedience-scope":["thaqalayn"],mawla:["ghadir-khumm"],jaail:["context-2-30","imamate"],manzilah:["context-7-142","context-20-30","context-20-32"],fadak:["context-19-6","context-4-7"],"context-19-6":["fadak"]};
also["context-5-56"]=[...new Set([...(also["context-5-56"]??[]),"wilayah"])];
also["wilayah"]=[...new Set([...(also["wilayah"]??[]),"context-5-56"])];
also["context-7-142"]=[...new Set([...(also["context-7-142"]??[]),"context-2-30"])];
also["context-2-30"]=[...new Set([...(also["context-2-30"]??[]),"context-7-142"])];
also["prophetic-choice"]=[...new Set([...(also["prophetic-choice"]??[]),"obedience-scope"])];
also["obedience-scope"]=[...new Set([...(also["obedience-scope"]??[]),"prophetic-choice"])];
also["mawla-meaning"]=[...new Set([...(also["mawla-meaning"]??[]),"mawla"])];
also["mawla"]=[...new Set([...(also["mawla"]??[]),"mawla-meaning"])];
also["household-heirs"]=[...new Set([...(also["household-heirs"]??[]),"purification"])];
also["purification"]=[...new Set([...(also["purification"]??[]),"household-heirs"])];
also["delegation-rank"]=[...new Set([...(also["delegation-rank"]??[]),"mubahilah"])];
also["mubahilah"]=[...new Set([...(also["mubahilah"]??[]),"delegation-rank"])];
also["pledge-kinship"]=[...new Set([...(also["pledge-kinship"]??[]),"saqifah"])];
also["saqifah"]=[...new Set([...(also["saqifah"]??[]),"pledge-kinship"])];

for(const [key,other] of [["context-21-73","imamate"],["context-32-24","imamate"],["absence-birth","jaail"],["absence-birth","occultation"],["kufa-court","purification"],["mahdi-lineage","purification"],["hurr-prayer","hurr-return"],["hurr-prayer","prayer-leadership"],["travel-prayer","combined-prayers"],["wudu-feet","dry-ablution"],["negotiation-terms","kufa-letters"],["water-order","context-5-8"],["ashura-eve","negotiation-terms"],["earth-inheritance","occultation"],["aaron-exception","context-2-30"],["delayed-pledge","saqifah"],["successor-precedents","saqifah"],["basra-authority","context-33-6"]] as const){
  also[key]=[...new Set([...(also[key]??[]),other])];
  also[other]=[...new Set([...(also[other]??[]),key])];
}
export const relatedTo=(key:string)=>[...new Set([
  ...(notesById.has(key)?[key]:[]),...(also[key]??[]),...Array.from(notesById).filter(([id])=>id===key||extendedFor(id)===key).map(([id])=>id)
])];
export const versePath=(ref:string)=>"/explore/?ref="+ref;
export const grammarPath=(ref:string)=>{
  const [c,v]=ref.split(":");
  return "https://corpus.quran.com/wordbyword.jsp?chapter="+c+"&verse="+v;
};
const letters="أبتثجحخدذرزسشصضطظعغفقكلمنهوي";
const keys="AbtvjHxd*rzs$SDTZEgfqklmnhwy";
export function rootPath(root:string) {
  const code=Array.from(root).map(ch=>keys[letters.indexOf(ch)]).join("");
  return "https://corpus.quran.com/qurandictionary.jsp?q="+encodeURIComponent(code);
}

// Editorial labels use ordinary spelling. Only use an approved passage's own token keys
// for comparison. Explicit witness spellings avoid a fuzzy search over unrelated words.
const aliases:Record<string,string[]>={
  "يَرِثُنِي":["يرثنى"], "أَخِي":["أخى"], "اخْلُفْنِي":["اخلفنى"], "اللَّيْلِ":["اليل"],
  "إِمَامًا":["إمما"], "الصَّلَاةَ":["الصلوة"], "نِسَاءَ النَّبِيِّ":["ينساء النبي","ينساء النبى","نساء النبى"],
  "وَأُولِي الْأَمْرِ":["وأولى الأمر"],
  "أُمَّهَاتُهُمْ":["أمهتهم"], "الْبَلَاغُ":["البلغ"], "تَعْلَمُهُمْ":["تعلمهم"],
  "لِآبَائِهِمْ":["لءابائهم","لآبائهم"], "بِالْمَوَدَّةِ":["بالمودة"],
  "لِلسَّاعَةِ":["للسعة"], "شَنَآنُ":["شنان","شنـٔان"],
  "لَيَسْتَخْلِفَنَّهُمْ":["ليستخلفنهم"], "أَطِيعُوا":["أطيعوا"],
};
export const wordForms=(note:WordNote)=>[note.form,...(aliases[note.form]??[])];
export function focusOf(row:VerseRow,note:WordNote) {
  if(row.ref!==note.verse)return null;
  for(const label of wordForms(note)){
    const keys=label.split(" ").map(keyOf);
    const pos=row.keys.findIndex((_,i)=>keys.every((k,j)=>k===row.keys[i+j]));
    if(pos>=0)return {pos,keys,form:row.tokens.slice(pos,pos+keys.length).map(t=>t.form).join(" ")};
  }
  return null;
}
export function concordance(index:TextIndex,note:WordNote){
  const row=index.byRef.get(note.verse);
  const focus=row&&focusOf(row,note);
  if(!focus)return null;
  const {keys}=focus;
  const matches=Array.from(index.byWord.get(keys[0])??[]).flatMap(i=>{
    const r=index.rows[i];
    const positions=r.keys.flatMap((_,j)=>keys.every((k,m)=>r.keys[j+m]===k)?[j+1]:[]);
    return positions.length?[{ref:r.ref,positions}]:[];
  });
  return {...focus,matches,total:matches.reduce((n,m)=>n+m.positions.length,0)};
}

