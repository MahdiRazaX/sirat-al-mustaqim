import {test} from "node:test";
import assert from "node:assert/strict";
import {notesByVerse,verseIndex} from "../../apps/web/lib/verse-evidence";
import added from "../../apps/web/lib/book-context-tafsir.json";
import mainBooks from "../../apps/web/lib/turath-books.json";
import expanded from "../../apps/web/lib/phase2-books.json";
import devotions from "../../apps/web/lib/devotions.json";
import expandedDevotions from "../../apps/web/lib/phase2-devotions.json";
const cases=[
 ["11:73","always excludes wives"],
 ["59:6","different claims"],
 ["59:7","not expressed in 59:7"],
 ["15:9","actual collated edition witnesses"],
 ["4:46","altered written text"],
 ["3:7","audible pause"],
 ["16:125","compulsory sectarian agreement"],
 ["8:61","does not record that treaty"],
 ["16:43","ḥasan or muwaththaq"],
 ["12:55","thematic"],
 ["3:169","specific rite"],
 ["48:18","unconditional verdict"]
] as const;
test("Twelve additional book-linked verse readings retain individual addresses and direct context",()=>{
 const guides=new Set([...mainBooks,...expanded,...devotions,...expandedDevotions].map(b=>b.id));
 for(const [ref,phrase] of cases){
  const n=added[ref];assert.ok(n,ref);
  assert.equal(n.checked,"2027-01-02");
  assert.equal(n.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  assert.equal(n.sources[1].url,ref==="48:18"?"https://al-islam.org/enlightening-commentary-light-holy-quran-vol-17/surah-al-fath-verses-17-29":"https://thaqalayn.com/quran/"+ref.replace(":","/"));
  assert.ok(n.sources.every(s=>s.name&&s.locator&&s.url.startsWith("https://")),ref);
  assert.ok(n.test.includes(phrase),ref);
  assert.ok(n.related.some(r=>r.href.startsWith("/turath/reading/")&&guides.has(r.href.split("/")[3])),ref);
  assert.equal(verseIndex().filter(r=>r.ref===ref&&r.note).length,1,ref);
  assert.equal(notesByVerse[ref].title,n.title);
 }
 assert.equal(Object.keys(notesByVerse).length,388);
 assert.equal(verseIndex().flatMap(r=>r.questions).length,100);
 assert.match(added["59:7"].test,/shares Ibn Kath/);
 assert.match(added["16:43"].test,/al-Behbūdī ṣaḥīḥ/);
 assert.match(added["12:55"].test,/reported citation by al-Riḍā/);
 assert.ok(added["12:55"].sources.some(s=>s.url==="https://al-islam.org/sw/node/39221"));
 assert.ok(added["16:43"].sources.some(s=>s.url.includes("/hadith/1/2/16/10")));
});
