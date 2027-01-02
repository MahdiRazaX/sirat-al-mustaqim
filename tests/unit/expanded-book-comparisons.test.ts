import assert from "node:assert/strict";
import {test} from "node:test";
import {closeReadings} from "../../apps/web/lib/edition-matches";
import {guideComparisonsByVerse} from "../../apps/web/lib/guide-comparisons";
import {researchGuides,guidePath} from "../../apps/web/lib/turath-paths";
import originals from "../../apps/web/lib/turath-books.json";
import expanded from "../../apps/web/lib/phase2-books.json";

const cases=[
 ["saduq-one-god","https://sunnah.com/muslim:179a","independent eyewitnesses"],
 ["forty-repentance","https://sunnah.com/tirmidhi:3537","ḥasan gharīb"],
 ["risalat-al-huquq","https://sunnah.com/bukhari:6014","chain for the whole treatise"],
 ["hilli-imamate","https://sunnah.com/bukhari:7144","named weak judgment"],
 ["tabatabai-quran-islam","https://sunnah.com/bukhari:335","editorial connections"],
 ["subhani-hujurat","https://sunnah.com/bukhari:2704","not a fresh independent witness"],
 ["heart-yasin", "https://thaqalayn.com/hadith/1/3/14/3", "physical mechanism"],
 ["qaraati-prayer-fatiha", "https://sunnah.com/bukhari:756", "different questions"],
 ["sharaf-basmala", "https://sunnah.com/nasai:905", "textual alteration"],
 ["khomeini-hamd", "https://thaqalayn.com/hadith/29/1/33/1", "different wording"],
 ["tabatabai-separate-letters", "https://sunnah.com/tirmidhi:2910", "ḥasan ṣaḥīḥ gharīb"],
 ["sobhanie-letters", "https://quran.com/3:1/tafsirs/en-tafisr-ibn-kathir", "argument from silence"],
 ["leghaei-clear", "https://thaqalayn.com/hadith/1/4/22/3", "not a second explicit grade"],
 ["pooya-baqarah", "https://sunnah.com/bukhari:4986", "post-Prophetic collection"],
 ["howard-irshad", "https://thaqalayn.com/hadith/1/4/126/1", "not another historical eyewitness"],
 ["howard-martyrdom", "https://al-islam.org/al-serat/vol-12-no-1-spring-1986/arabic-accounts-al-husayns-martyrdom-howard/arabic-accounts-al-husayns-martyrdom", "Shared underlying transmission"],
 ["golpaygani-fadak", "https://sunnah.com/bukhari:4240", "distinct legal claims"],
 ["khetia-fatima", "https://thaqalayn.com/hadith/1/4/130/5", "does not transmit each sentence"],
 ["thaqalayn-versions", "https://sunnah.com/tirmidhi:3788", "not a second Companion witness"],
 ["qurashi-hasan", "https://babelmadina.com/livre/irshad/124", "not the wording of the actual agreement"],
 ["qurashi-zayn", "https://thaqalayn.com/hadith/2/1/32/2", "does not identify the audience or date"],
 ["nahj-sermon-three", "https://sunnah.com/muslim:1823a", "not proof that everyone accepted"],
 ["kermani-light", "https://thaqalayn.com/hadith/1/4/13/1", "one exclusive mapping"],
 ["pooya-revelation", "https://sunnah.com/bukhari:2", "A shared verb does not equal a shared office"],
 ["foroutan-prophethood", "https://thaqalayn.com/hadith/1/4/3/2", "majhūl"],
 ["jafri-reason", "https://sunnah.com/bukhari:2", "not empirical proof"],
 ["haqq-knowledge", "https://quran.com/26:193/tafsirs/en-tafisr-ibn-kathir", "without specifying a physical mechanism"],
 ["pooya-unseen", "https://sunnah.com/bukhari:50", "not possession"],
 ["golpaygani-unseen", "https://thaqalayn.com/hadith/39/2/31/19", "not two independent witnesses"],
 ["mutahhari-unseen", "https://thaqalayn.com/hadith/2/1/14/5", "does not establish identical doctrines"],
 ["bashvi-mubahalah", "https://sunnah.com/tirmidhi:2999", "selection in the encounter"],
 ["qazwini-household", "https://sunnah.com/tirmidhi:3787", "contrary exegetical witness"],
 ["rizvi-vicegerency", "https://thaqalayn.com/hadith/1/4/2/2", "theological necessity argument"],
 ["jalali-household", "https://quran.com/33:33/tafsirs/en-tafisr-ibn-kathir", "shared tradition"],
 ["masoud-cloak", "https://sunnah.com/tirmidhi:3787", "expanded wording"],
 ["shahba-cloak", "https://sunnah.com/tirmidhi:3787", "complete compiler-to-Jābir chain"],
 ["encyclopedia-household", "https://sunnah.com/muslim:2408a", "Zayd’s subsequent definition"],
 ["tijani-imamate", "https://thaqalayn.com/hadith/1/4/2/2", "unnamed link"],
 ["jafariyan-tahrif", "https://sunnah.com/bukhari:4987", "particular verse was deliberately altered"],
 ["enquiries-transmission", "https://sunnah.com/bukhari:4986", "different immediate witnesses"],
 ["ordoni-fadak", "https://thaqalayn.com/hadith/1/4/130/5", "same legal title"],
 ["qurashi-baqir", "https://sunnah.com/muslim:1218a", "The two men named Jābir are different"],
 ["qurashi-rida", "https://al-islam.org/sw/node/39221", "2 or 5 Ramaḍān"],
 ["mutahhari-hudaybiyyah", "https://thaqalayn.com/hadith/8/1/503/1", "not independent Companion witnesses"],
 ["azadari-forty", "https://sunnah.com/bukhari:1303", "not corroboration"],
 ["qurashi-sadiq", "https://thaqalayn.com/hadith/7/6/1/1", "weak according to the prevalent opinion"],
 ["qurashi-yazid", "https://sunnah.com/bukhari:7111", "not the Prophet personally naming Yazīd"],
 ["amini-kazim", "https://thaqalayn.com/hadith/1/4/71/12", "not an independent witness"],
 ["jawad-newborn", "https://thaqalayn.com/hadith/1/4/122/3", "not two independent witnesses"],
 ["qurashi-hadi", "https://thaqalayn.com/hadith/1/4/123/7", "not necessarily the date of arrival"],
 ["qurashi-askari", "https://najafdesertlibrary.com/book/تحف-العقول-عن-آل-الرسول-صلى-الله-عليه-وآله/v/1/p/497", "digital reference discrepancy"],
 ["wofis-jawad", "https://thaqalayn.com/hadith/1/4/73/13", "confessional enumeration"],
 ["rizvi-prophet", "https://sunnah.com/bukhari:3", "not sermon 192"],
 ["sabouri-medina", "https://sunnah.com/bukhari:3698", "does not present a complete roster"],
 ["light-within-practice","https://sunnah.com/bukhari:2620","not two chains of a single event"],
 ["makarem-belief","https://thaqalayn.com/hadith/2/1/51/1","does not itself provide a roster"],
 ["amini-just-leader","https://thaqalayn.com/hadith/1/1/0/21","not a demonstrated manuscript change"],
 ["amini-accounting","https://thaqalayn.com/hadith/2/1/203/2","not an independent immediate route"],
 ["shining-sun-abasa","https://sunnah.com/tirmidhi:3331","cannot establish ʿUthmān’s identity"],
 ["shomali-wilayah-witness","https://thaqalayn.com/hadith/1/4/9/4","not an exhaustive roster"],
 ["khalfan-physicians","https://sunnah.com/bukhari:5678","not a clinical trial"],
 ["nuri-names","https://sunnah.com/abudawud:4282","not a compilation of 182 independent chains"],

 ["bhanji-bees","https://sunnah.com/bukhari:5684","not automatically an exclusive biological classification"],
 ["leghaei-fingerprints","https://sunnah.com/bukhari:5684","not an empirical test"],
 ["sadr-mahdi","https://thaqalayn.com/hadith/27/1/28/14","locator discrepancy between editions"],
 ["yazdi-recognition","https://sunnah.com/muslim:1821a","not all twelve names"],
 ["hayat-light","https://thaqalayn.com/hadith/14/2/15/5","do not establish one exclusive mapping"],
 ["ayoub-husayn","https://sunnah.com/bukhari:4818","contrary exegetical witness"],
 ["hayat-mubahilah-days","https://sunnah.com/muslim:2404d","not a verified duration of the whole debate"],
 ["taff-ibn-sad","https://thaqalayn.com/hadith/2/1/72/3","not automatically provide three independent witnesses"],
 ["qazwini-ghadir","https://sunnah.com/tirmidhi:3713","not two independent Companion witnesses"],
 ["tawhid-speeches","https://sunnah.com/muslim:395a","different transmission and wording"],
 ["haqq-yaqin-routes","https://thaqalayn.com/hadith/1/4/64/3","not a demonstrated textual alteration"],
 ["qurashi-ali","https://sunnah.com/bukhari:4498","not independent eyewitness reports"],
 ["mutahhari-nahj","https://sunnah.com/muslim:1827","not a verified pre-Raḍī witness"],
 ["vittor-batin","https://thaqalayn.com/hadith/1/4/32/1","not identical to a report that names all twelve"],
] as const;

test("Selected expanded book comparisons preserve edition, exact witnesses, limits and reverse verse paths",()=>{
 for(const [id,url,phrase] of cases){
  const g=expanded.find(g=>g.id===id)!;
  const r=closeReadings.guides[id];
  assert.ok(g&&r,id);
  assert.equal(researchGuides.filter(x=>x.id===id).length,1);
  assert.ok(r.sources.some(x=>x.url===g.url),id);
  assert.ok(r.sources.some(x=>x.url===url&&x.locator.length>10),id);
  assert.ok((r.reading+" "+r.challenge).includes(phrase),id);
  assert.ok(r.sources.every(x=>x.url.startsWith("https://")&&x.locator&&x.name),id);
  for(const v of g.verses)assert.ok(guideComparisonsByVerse.get(v)?.some(x=>x.href===guidePath(g)),id+" "+v);
 }
 assert.equal(Object.keys(closeReadings.guides).length,124);
 assert.equal([...originals,...expanded].filter(x=>closeReadings.guides[x.id]).length,100);
 assert.equal(originals.filter(x=>closeReadings.guides[x.id]).length,22);
 assert.equal(expanded.filter(x=>closeReadings.guides[x.id]).length,78);
});
