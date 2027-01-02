import {test} from "node:test";
import assert from "node:assert/strict";
import {closeReadings} from "../../apps/web/lib/edition-matches";
import {stories} from "../../apps/web/lib/stories";
import {connectedVerse} from "../../apps/web/lib/verse-connections";
const cases=[
 ["letters","49:6","https://najafdesertlibrary.com/book/الإرشاد/v/2/p/38", "conditional"],
 ["pledge","48:10","https://najafdesertlibrary.com/book/تاريخ-الطبري-تاريخ-الأمم-والملوك-دار-المعارف/v/5/p/411","independent letters"],
 ["kufa","33:33","https://sunnah.com/bukhari:3748","not one combined speech"],
 ["zaynab","33:33","https://sunnah.com/muslim:2424","not a witness"],
 ["memory","33:21","https://thaqalayn.com/hadith/29/1/17/4","not three independent witnesses"],
 ["mecca","49:6","https://najafdesertlibrary.com/book/الإرشاد/v/2/p/66","separate questions"],
 ["halt","4:97","https://najafdesertlibrary.com/book/الإرشاد/v/2/p/84","different verse"],
 ["return","39:53","https://najafdesertlibrary.com/book/تاريخ-الطبري/v/4/p/325","not a witness"],
 ["martyrdom","3:169","https://sunnah.com/bukhari:3748","not a verse naming him"],
 ["tents","4:135","https://najafdesertlibrary.com/book/الإرشاد/v/2/p/113","not Ḥumayd’s claimed intervention"],
] as const;
test("All 16 Karbala episodes have distinct comparisons; ten new ones have focal links and source limits",()=>{
 const passages=stories.find(s=>s.id==="karbala")!.chapters.flatMap(c=>c.entries);
 assert.equal(passages.length,16);
 assert.equal(Object.keys(closeReadings.karbala).length,16);
 for(const p of passages)assert.ok(closeReadings.karbala[p.id],p.id);
 for(const [id,verse,url,phrase] of cases){
  const c=closeReadings.karbala[id];
  assert.equal(passages.find(p=>p.id===id)?.verse,verse);
  assert.equal(c.reviewedOn,"1 January 2027");
  assert.ok(c.sources.length>=4,id);
  assert.ok(c.sources.some(s=>s.url===url),id);
  assert.ok(c.sources.some(s=>s.name.startsWith("Ibn Kathīr")),id);
  assert.ok(c.sources.some(s=>s.name.startsWith("Nūr al-Qurʾān")),id);
  assert.ok((c.reading+" "+c.challenge).includes(phrase),id);
  assert.ok(connectedVerse(verse,[]).episodes.some(x=>x.href==="/turath/stories/karbala/#"+id),id);
 }
});
