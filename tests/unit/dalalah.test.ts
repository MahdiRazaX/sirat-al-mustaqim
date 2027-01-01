import test from "node:test";
import assert from "node:assert/strict";
import {topics} from "../../apps/web/lib/topics";
import {chapters} from "../../apps/web/lib/chapters";
import {notesById,mainWords,concordance,rootPath,relatedTo,extendedFor} from "../../apps/web/lib/words";
import {guides} from "../../apps/web/lib/word-guides";
import {buildTextIndex} from "../../apps/web/lib/text-study";
import {debates} from "../../apps/web/lib/debates";

function valid(ref:string){
  const [s,a]=ref.split(":").map(Number);
  assert.ok(a>=1&&a<=chapters[s-1]?.ayahCount,ref);
}
test("every Mizan question has a language note at the matching verse, without creating additional debates",()=>{
  assert.equal(topics.length,100);
  assert.equal(new Set(topics.map(t=>t.verse)).size,82);
  assert.equal(Object.keys(debates).length,topics.length);
  for(const t of topics)assert.equal(notesById.get(t.id)?.verse,t.verse,t.id);
  for(const [key,n] of notesById){
    valid(n.verse);valid(n.parallel);
    assert.notEqual(n.verse,n.parallel);
    assert.equal(n.root.length,3);
    assert.equal(new URL(rootPath(n.root)).searchParams.get("q")?.length,3);
    assert.ok(n.grammar&&n.reading.length>65&&n.gloss&&n.form);
    if(n.deep)assert.ok(guides[n.deep]);
    assert.ok(Object.hasOwn(debates,key)||Object.hasOwn(guides,key));
  }
});
test("each extended reading has specific external evidence for both sides and a challenge",()=>{
  assert.equal(mainWords.length,103);
  assert.deepEqual(Object.keys(guides).sort(),mainWords.map(w=>w[0]).sort());
  for(const [id,guide] of Object.entries(guides)){
    assert.ok(relatedTo(id).some(key=>Object.hasOwn(debates,key)));
    assert.ok(guide.context.some(([v])=>v===notesById.get(id)?.verse));
    for(const [ref] of guide.context)valid(ref);
    assert.ok(guide.challenge&&guide.test&&guide.inference);
    for(const witness of [guide.sunni,guide.shia]){
      assert.ok(witness.text&&witness.sources.length);
      for(const [title,url] of witness.sources)assert.ok(title&&new URL(url).protocol==="https:");
    }
  }
  assert.equal(notesById.get("ghadir-khumm")?.root,"بلغ");
  assert.equal(notesById.get("mawla")?.root,"ولي");
  assert.match(guides.mubahilah.sunni.text,/omits the Companion/);
});
test("synthetic Arabic forms keep suffixes, conjunctions, repeated positions and word boundaries",()=>{
  const form="وَأَنْفُسَنَا";
  const index=buildTextIndex([form+" "+form,"أنفسنا وأنفسكم","وانفسنا"].map((text,i)=>({text,surah:3,ayah:61+i,en:""})));
  const note=notesById.get("mubahilah")!;
  const m=concordance(index,note);
  assert.equal(m?.total,3);
  assert.deepEqual(m?.matches,[{ref:"3:61",positions:[1,2]},{ref:"3:63",positions:[1]}]);
  assert.equal(index.rows[0].text,form+" "+form);
  assert.equal(concordance(index,{...note,verse:"3:62"}),null);
  assert.equal(concordance(index,{...note,form:form+" "+form})?.total,1);
});

test("the label can use ordinary spelling while counts use only the approved spelling",()=>{
  for (const [id,token] of [["context-19-6","يرثنى"],["context-20-30","أخى"],["context-7-142","اخلفنى"],["ashura-eve","اليل"]]){
    const note=notesById.get(id)!;
    const [surah,ayah]=note.verse.split(":").map(Number);
    const index=buildTextIndex([token,note.form].map((text,i)=>({text,surah,ayah:ayah+i,en:""})));
    const hit=concordance(index,note);
    assert.equal(hit?.form,token);
    assert.equal(hit?.total,1);
  }
});


test("new grammar guides address exact token positions and do not confuse recitations with edition edits",()=>{
 assert.deepEqual(guides["context-16-44"].context.map(([ref,,pos])=>[ref,pos]),[["16:44",6],["16:64",6]]);
 assert.deepEqual(guides["context-21-73"].context.map(([ref,,pos])=>[ref,pos]),[["21:73",3],["32:24",4],["28:41",2]]);
 assert.match(guides["context-21-73"].shia.text,/weak, resembling trustworthy/);
 assert.match(guides["context-32-24"].count,/recitation distinction, not a digital alteration/);
 assert.match(guides["context-32-24"].challenge,/sufficient condition/);
});

test("four new readings distinguish lexical forms, shared reports and actual claims",()=>{
  const expected=[
    ["fadak", [["27:16",1],["19:6",1],["4:7",2],["35:32",2]]],
    ["context-19-6", [["19:6",1],["27:16",1],["35:32",2]]],
    ["manzilah", [["20:29",3],["25:35",9],["7:142",16]]],
    ["twelve-successors", [["5:12",11],["7:160",4],["18:97",8],["50:36",10]]]
  ] as const;
  for(const [id,refs] of expected){
    assert.deepEqual(guides[id].context.map(([ref,,pos])=>[ref,pos]),refs);
    assert.equal(relatedTo(id)[0],id);
    assert.equal(extendedFor(id),id);
    assert.equal(notesById.get(id)?.deep,undefined);
    assert.equal(guides[id].sunni.sources.some(([title])=>title.startsWith("Ibn Kathīr")),true);
    assert.equal(guides[id].shia.sources.some(([title])=>title.startsWith("Nūr")),true);
  }
  for(const [id,deep] of [["context-4-7","fadak"],["context-20-30","manzilah"],["context-20-32","manzilah"]]){
    assert.equal(extendedFor(id),id);
    assert.equal(notesById.get(id)?.deep,undefined);
    assert.ok(relatedTo(deep).includes(id));
  }
  assert.match(guides.fadak.shia.text,/ḥasan \(Mirʾāt 3\/132\)/);
  assert.match(guides.fadak.test,/prior gift and an estate share/);
  assert.match(guides["context-19-6"].sunni.text,/not independent evidence/);
  assert.match(guides.manzilah.sunni.text,/converge on Saʿd/);
  assert.match(guides.manzilah.challenge,/counterfactual extension/);
  assert.match(guides["twelve-successors"].shia.text,/marfūʿ/);
  assert.match(guides["twelve-successors"].challenge,/ʿAqabah/);
});


test("four further guides distinguish recitation, collective predicates, chronology and conduct",()=>{
  const expected = [
    ["kufa-letters", [["49:6",8],["4:94",9]]],
    ["siffin-responsibility", [["49:9",9],["42:42",7],["6:164",undefined]]],
    ["selective-return", [["27:83",6],["18:47",11],["67:8",8]]],
    ["companions-choice", [["33:23",4],["33:15",undefined],["48:10",12]]],
  ] as const;
  for(const [id,refs] of expected){
    const guide=guides[id];
    assert.deepEqual(guide.context.map(([ref,,pos])=>[ref,pos]),refs);
    assert.equal(extendedFor(id),id);
    assert.equal(notesById.get(id)?.deep,undefined);
    assert.ok(guide.further?.some(([,url])=>url==="/quran/"+notesById.get(id)?.verse.replace(":","/")+"/#tafsir"));
    assert.ok(guide.shia.sources.some(([name])=>name.startsWith("Nūr")));
  }
  assert.match(guides["kufa-letters"].count,/words 9 and 33/);
  assert.match(guides["kufa-letters"].count,/not evidence of a digital alteration/);
  assert.match(guides["siffin-responsibility"].shia.text,/full route and individual grade remain unverified/);
  assert.match(guides["selective-return"].challenge,/67:8 is a lexical counterexample/);
  assert.match(guides["companions-choice"].sunni.text,/not two independent Companion witnesses/);
});

test("six justice and authority related guides retain exact morphology, source limitations and Mizan identities",()=>{
 const expected=[
  ["context-4-135",[["4:135",6],["5:8",8],["72:14",5],["49:9",30]]],
  ["context-5-8",[["5:8",15],["4:135",27]]],
  ["context-20-109",[["20:109",7],["2:255",26],["53:26",14]]],
  ["context-42-11",[["42:11",15],["112:4",4],["2:255",42]]],
  ["ayat-al-kursi",[["2:255",42],["38:34",6],["42:11",15]]],
  ["context-5-99",[["5:99",5],["5:67",3],["13:40",11]]]
 ] as const;
 for(const [id,refs] of expected){
  const g=guides[id];
  assert.deepEqual(g.context.map(([v,,pos])=>[v,pos]),refs);
  assert.equal(extendedFor(id),id);
  assert.ok(g.further?.some(([,url])=>url==="/quran/"+notesById.get(id)?.verse.replace(":","/")+"/#tafsir"));
  assert.equal(notesById.get(id)?.deep,undefined);
  assert.ok(g.shia.sources.some(([title])=>title.startsWith("Nūr")));
 }
 assert.match(guides["context-4-135"].count,/Root identity is not semantic identity/);
 assert.match(guides["context-5-8"].shia.text,/ḍaʿīf \(Mirʾāt 10\/298\)/);
 assert.match(guides["context-20-109"].challenge,/not a standing unconditional grant/);
 assert.match(guides["context-42-11"].shia.text,/not a second independent transmission/);
 assert.match(guides["ayat-al-kursi"].sunni.text,/note 51/);
 assert.match(guides["ayat-al-kursi"].shia.text,/unclear trailing text/);
 assert.match(guides["context-5-99"].sunni.text,/Shuʿbah expresses the uncertainty/);
 assert.match(guides["context-5-99"].shia.text,/converge at Ibn Udhaynah/);
});

test("fifteen scope guides preserve lexical contrasts, direct witnesses and counterarguments",()=>{
 const expected:Record<string,[string,number?][]>={
 "last-document":[["2:282",10],["2:283",7]], "temporary-marriage":[["4:24",23],["4:25",27],["6:128",15]],
 "khums-gains":[["8:41",3],["8:1",3]], "food-scripture":[["5:5",5],["5:3",21]],
 "divorce-home":[["65:1",14],["65:6",1]], "oath-expiation":[["5:89",28],["58:4",3]],
 "hour-knowledge":[["7:187",8],["31:34",4],["7:188",14]], "reappearance-date":[["7:187",23],["7:188",14]],
 "jesus-death":[["4:159",9],["4:158",undefined]], "jesus-sign":[["43:61",3],["43:57",3],["7:187",3]],
 "yazid-pledge":[["48:10",3],["48:18",7]], "mahdi-name":[["33:5",2],["33:4",18]],
 "context-28-4":[["28:4",9],["28:5",6],["4:97",12]],"route-blocked":[["4:97",12],["4:98",2],["28:4",9]],
 "divine-justice":[["4:40",4],["6:160",16]]
 };
 for(const [id,refs] of Object.entries(expected)){
  const g=guides[id];
  assert.deepEqual(g.context.map(([ref,,pos])=>[ref,pos]),refs,id);
  assert.equal(extendedFor(id),id);
  assert.equal(notesById.get(id)?.deep,undefined);
  assert.ok(g.further?.some(([,url])=>url==="/quran/"+notesById.get(id)?.verse.replace(":","/")+"/#tafsir"));
  assert.ok(g.sunni.sources.some(([title])=>title.startsWith("Ibn Kathīr")));
  assert.ok(g.shia.sources.some(([title])=>title.startsWith("Nūr al-Qurʾān")));
 }
 assert.match(guides["temporary-marriage"].shia.text,/anomalous 0\/227/);
 assert.match(guides["khums-gains"].shia.text,/majhūl/);
 assert.match(guides["divorce-home"].count,/feminine plural object/);
 assert.match(guides["oath-expiation"].shia.text,/not proof/);
 assert.match(guides["jesus-death"].sunni.text,/not the Prophet's reported speech/);
 assert.match(guides["jesus-sign"].sunni.text,/unnamed commander/);
 assert.match(guides["route-blocked"].shia.text,/reversed against the Arabic/);
 assert.match(guides["divine-justice"].sunni.text,/not independent Companion support/);
});

test("twelve new word guides distinguish addressee, recipients and scope",()=>{
 const expected:Record<string,[string,number][]>={"straight-path": [["1:6", 3], ["6:153", 4]], "context-1-5": [["1:5", 4], ["2:45", 1], ["5:2", 38]], "context-1-7": [["1:7", 3], ["4:69", 8]], "context-2-177": [["2:177", 2], ["5:2", 40]], "context-2-186": [["2:186", 6], ["50:16", 10]], "context-3-159": [["3:159", 19], ["42:38", 7]], "context-4-58": [["4:58", 14], ["4:59", 4]], "context-4-83": [["4:83", 20], ["4:59", 12]], "context-24-55": [["24:55", 8], ["10:14", 3]], "succession": [["26:214", 1], ["26:215", 1]], "context-26-215": [["26:215", 1], ["17:24", 1]], "context-53-4": [["53:4", 5], ["53:3", 2]]};
 for(const [id,refs] of Object.entries(expected)){
  const g=guides[id];
  assert.deepEqual(g.context.map(([v,,position])=>[v,position]),refs,id);
  assert.equal(extendedFor(id),id);
  assert.ok(g.sunni.sources.some(([title])=>title.startsWith("Ibn Kathīr")));
  assert.ok(g.shia.sources.some(([title])=>title.startsWith("Nūr al-Qurʾān")));
  assert.ok(g.further?.some(([,url])=>url==="/quran/"+notesById.get(id)?.verse.replace(":","/")+"/#tafsir"));
 }
 assert.match(guides["context-3-159"].sunni.text,/Darussalam displays ḍaʿīf/);
 assert.match(guides["context-4-58"].shia.text,/does not quote the verse/);
 assert.match(guides["context-4-83"].shia.text,/majhūl.*ṣaḥīḥ/);
 assert.match(guides["context-24-55"].inference,/not identified by the suffix/);
 assert.match(guides.succession.shia.text,/not been verified/);
 assert.match(guides["context-53-4"].shia.text,/not evidence of deliberate change/);
});


test("twelve further guides give distinct exact grammar and comparative evidence to existing questions",()=>{
 const expected:Record<string,[string,number][]>= {"thaqalayn": [["4:59", 4], ["4:80", 2]], "ghadir-khumm": [["5:67", 3], ["5:99", 5]], "infallibility": [["53:3", 2], ["53:4", 5]], "occultation": [["28:5", 6], ["28:4", 9]], "context-20-30": [["20:30", 2], ["20:29", 3]], "context-20-32": [["20:32", 1], ["7:142", 16]], "context-3-59": [["3:59", 6], ["3:61", 17]], "context-3-64": [["3:64", 7], ["3:61", 17]], "context-33-32": [["33:32", 1], ["33:33", 24]], "context-33-34": [["33:34", 1], ["33:32", 1], ["33:33", 24]], "context-33-6": [["33:6", 7], ["4:23", 3]], "context-4-7": [["4:7", 2], ["4:11", 7]]};
 for(const [id,refs] of Object.entries(expected)){
  const g=guides[id];
  assert.deepEqual(g.context.map(([v,,position])=>[v,position]),refs,id);
  assert.equal(extendedFor(id),id);
  assert.ok(g.sunni.sources.some(([title])=>title.startsWith("Ibn Kathīr")));
  assert.ok(g.shia.sources.some(([title])=>title.startsWith("Nūr")));
  assert.ok(g.further?.some(([,url])=>url==="/quran/"+notesById.get(id)?.verse.replace(":","/")+"/#tafsir"));
 }
 assert.match(guides.thaqalayn.shia.text,/converge on Abū Baṣīr/);
 assert.match(guides["ghadir-khumm"].sunni.text,/Shuʿbah is unsure/);
 assert.match(guides.occultation.shia.text,/jary/);
 assert.match(guides["context-20-30"].sunni.text,/not two independent Companion witnesses/);
 assert.match(guides["context-3-64"].shia.text,/share the lower witness/);
 assert.match(guides["context-33-32"].count,/exclusive membership list/);
 assert.match(guides["context-4-7"].challenge,/prior ownership/);
});


test("twelve new focal word guides distinguish morphology, transfer and historical evidence",()=>{
 const expected:Record<string,[string,number?][]>= {"context-5-13": [["5:13", 2], ["5:12", undefined]], "context-5-3": [["5:3", 41], ["5:3", 44], ["5:67", 3]], "context-5-56": [["5:56", 2], ["5:55", undefined]], "context-69-44": [["69:44", 2], ["69:45", 1]], "context-7-142": [["7:142", 16], ["7:142", 19], ["20:32", undefined]], "prophetic-choice": [["4:59", 9], ["42:38", 6]], "prayer-leadership": [["4:102", 6], ["4:101", 9], ["42:38", 5]], "mawla-meaning": [["5:67", 3], ["5:56", 2], ["33:6", undefined]], "two-trusts-words": [["3:103", 1], ["3:101", 11]], "household-heirs": [["33:6", 9], ["8:75", 11]], "delegation-rank": [["3:61", 17], ["3:61", 18]], "pledge-kinship": [["42:38", 6], ["4:59", 9], ["33:6", undefined]]};
 for(const [id,refs] of Object.entries(expected)){
  const g=guides[id];
  assert.deepEqual(g.context.map(([ref,,pos])=>[ref,pos]),refs,id);
  assert.equal(extendedFor(id),id);
  assert.ok(g.sunni.sources.some(([title])=>title.startsWith("Ibn Kathīr")));
  assert.ok(g.shia.sources.some(([title])=>title.startsWith("Nūr")));
  assert.ok(g.further?.some(([,url])=>url==="/quran/"+notesById.get(id)?.verse.replace(":","/")+"/#tafsir"));
  const old=notesById.get(id)?.deep;
  if(old){assert.ok(relatedTo(old).includes(id));assert.ok(relatedTo(id).includes(old));}
 }
 assert.match(guides["context-5-13"].challenge,/cannot, by itself/);
 assert.match(guides["context-5-3"].shia.text,/Abū al-Jārūd expressly excepted/);
 assert.match(guides["context-69-44"].inference,/does not report a historical act/);
 assert.match(guides["context-7-142"].sunni.text,/shared Companion/);
 assert.match(guides["prophetic-choice"].shia.text,/converge on that witness/);
 assert.match(guides["mawla-meaning"].sunni.text,/does not quote 5:67/);
 assert.match(guides["two-trusts-words"].shia.text,/bracketed rope phrase/);
 assert.match(guides["pledge-kinship"].shia.text,/not stated in the letter/);
});

test("thirteen new studies preserve distinct historical, grammatical and legal questions",()=>{
 const expected:Record<string,[string,number?][]>={
  "aaron-exception":[["7:142",16],["7:142",19],["20:30",undefined]],"uhud-pardon":[["3:155",15],["3:155",3],["3:152",undefined]],
  "hidden-hypocrisy":[["9:101",13],["9:101",15],["9:100",undefined]],"civil-conflict":[["49:9",4],["49:9",9],["49:10",undefined]],
  "later-believers":[["59:10",11],["59:10",17],["4:135",undefined]],"hatib-letter":[["60:1",11],["60:1",35],["60:8",undefined]],
  "slander-burden":[["24:11",19],["24:11",16],["24:15",undefined]],"basra-authority":[["33:6",7],["33:6",2],["33:53",undefined]],
  "delayed-pledge":[["42:38",8],["48:10",undefined]],"successor-precedents":[["42:38",7],["42:38",6],["3:159",undefined]],
  "dry-ablution":[["4:43",38],["4:43",36],["5:6",undefined]],"combined-prayers":[["17:78",3],["17:78",6],["11:114",undefined]],
  "fasting-dawn":[["2:187",36],["2:187",42],["97:5",undefined]]
 };
 for(const [id,refs] of Object.entries(expected)){
  const g=guides[id];
  assert.deepEqual(g.context.map(([ref,,pos])=>[ref,pos]),refs,id);
  assert.equal(extendedFor(id),id);
  assert.ok(g.sunni.sources.some(([title])=>title.startsWith("Ibn Kathīr")));
  assert.ok(g.shia.sources.some(([title])=>title.startsWith("Nūr")));
  assert.ok(g.further?.some(([,url])=>url==="/quran/"+notesById.get(id)?.verse.replace(":","/")+"/#tafsir"));
  const old=notesById.get(id)?.deep;
  if(old){assert.ok(relatedTo(old).includes(id));assert.ok(relatedTo(id).includes(old));}
 }
 assert.match(guides["hidden-hypocrisy"].sunni.text,/no individual names/);
 assert.match(guides["civil-conflict"].sunni.text,/not the Arabic name Abū Bakrah/);
 assert.match(guides["slander-burden"].shia.text,/0\/429 locator needs print reconciliation/);
 assert.match(guides["basra-authority"].sunni.text,/same speaker/);
 assert.match(guides["delayed-pledge"].inference,/contrary evidence to both immediate unanimity/);
 assert.match(guides["dry-ablution"].challenge,/not make al-Ṣādiq's reported demonstration a separate connected eyewitness route/);
 assert.match(guides["fasting-dawn"].challenge,/share their route/);
});

test("every pinned word note has its own extended reading and final eleven retain precise positions",()=>{
 assert.equal(notesById.size,103);
 assert.deepEqual([...notesById.keys()].sort(),Object.keys(guides).sort());
 for(const id of notesById.keys()) assert.equal(extendedFor(id)??id,id);
 for(const id of ["context-21-73","context-32-24"]){ assert.ok(relatedTo("imamate").includes(id)); assert.ok(relatedTo(id).includes("imamate")); }
 for(const [id,v,pos] of [["travel-prayer","4:101",9],["hurr-prayer","4:102",7],["hurr-return","39:53",8],["ashura-eve","73:20",9],["water-order","5:8",11],["absence-birth","28:5",9],["kufa-court","33:33",23],["mahdi-lineage","33:33",22],["earth-inheritance","21:105",10],["wudu-feet","5:6",15],["negotiation-terms","49:6",7]] as const){
  const g=guides[id];
  assert.equal(notesById.get(id)?.verse,v);
  assert.deepEqual([g.context[0][0],g.context[0][2]],[v,pos]);
  assert.ok(g.sunni.sources.some(([t])=>t.startsWith("Ibn Kathīr")));
  assert.ok(g.shia.sources.some(([t])=>t.startsWith("Nūr")));
  assert.ok(g.further?.some(([,url])=>url==="/quran/"+v.replace(":","/")+"/#tafsir"));
 }
 assert.match(guides["mahdi-lineage"].shia.text,/al-Jawād/);
 assert.match(guides["wudu-feet"].shia.text,/not independent lower routes/);
 assert.ok(relatedTo("jaail").includes("absence-birth"));
 assert.ok(relatedTo("purification").includes("kufa-court"));
 assert.ok(relatedTo("purification").includes("mahdi-lineage"));
});
