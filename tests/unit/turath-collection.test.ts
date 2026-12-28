import {test} from "node:test";
import assert from "node:assert/strict";
import {chapters} from "../../apps/web/lib/chapters";
import {communityStudies} from "../../apps/web/lib/community";
import {library,listVolume,parsePointer} from "../../apps/web/lib/library";
import {
  cardURL,devotionalReports,devotionalURL,devotions,findTexts,indexURL,key,researchGuides
} from "../../apps/web/lib/turath-paths";

test("book and devotional guides retain precise sources, study links and valid thematic Quran references",()=>{
  const sources=researchGuides.filter(g=>!devotionalReports.includes(g));
  assert.equal(sources.length,346);
  assert.equal(sources.filter(g=>g.category==="Dua").length,96);
  assert.equal(sources.filter(g=>g.category==="Ziyarat").length,50);
  assert.equal(new Set(researchGuides.map(g=>g.url)).size,researchGuides.length);
  assert.equal(new Set(researchGuides.map(g=>g.id)).size,researchGuides.length);
  const studies=new Set(communityStudies.map(s=>s.id));
  for(const g of researchGuides){
    const section=g.category==="Dua"?"duas":g.category==="Ziyarat"?"ziyarat":"books";
    assert.match(g.id,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.equal(cardURL(g),"/turath/"+section+"/#"+g.id);
    if(sources.includes(g))assert.match(g.url,/^https:\/\/(?:al-islam\.org|thaqalayn\.com|(?:www\.)?duas\.org)\/.+/);
    for(const field of [g.title,g.author,g.edition,g.locator,g.description])assert.ok(field.trim(),g.id);
    assert.ok(g.related.length&&g.verses.length,g.id);
    for(const id of g.related)assert.ok(studies.has(id),g.id+" → "+id);
    for(const ref of g.verses){
      assert.match(ref,/^[1-9]\d*:[1-9]\d*$/);
      const [surah,ayah]=ref.split(":").map(Number);
      assert.ok(ayah<=chapters[surah-1]?.ayahCount,g.id+" → "+ref);
    }
  }
  const mubahilah=researchGuides.filter(g=>g.related.includes("mubahilah")&&g.verses.includes("3:61"));
  assert.ok(mubahilah.some(g=>g.category==="Hadith")&&mubahilah.some(g=>g.category==="History"));
});

test("bilingual titles point to separate edition pages and distinct local fragments",()=>{
  assert.equal(devotions.length,72);
  assert.equal(new Set(devotions.map(d=>d.id)).size,72);
  assert.deepEqual(["Dua","Weekday","Sahifa","Ziyarat"].map(k=>devotions.filter(d=>d.section===k).length),[6,7,54,5]);
  const paths=new Set(researchGuides.map(cardURL));
  for(const d of devotions){
    assert.match(d.id,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.match(d.arabic,/\p{Script=Arabic}/u);
    assert.match(d.title,/\p{Script=Latin}/u);
    assert.equal(devotionalURL(d.id),"https://thaqalayn.com/duas/"+d.id);
    assert.equal(devotionalURL(d.id,true),"https://thaqalayn.com/ar/duas/"+d.id);
    assert.equal(indexURL(d),"/turath/"+(d.section==="Ziyarat"?"ziyarat":"duas")+"/#text-"+d.id);
    assert.ok(!paths.has(indexURL(d)),d.id);
  }
});

test("each devotional report identifies a real library record and credits its translator",()=>{
  assert.equal(devotionalReports.length,6);
  for(const r of devotionalReports){
    assert.equal(r.url,"https://thaqalayn.com/hadith/"+r.locator);
    const pointer=parsePointer(r.locator);
    assert.deepEqual(listVolume(pointer,1).ids,[r.locator]);
    const work=library.works.find(w=>w.volumes.some(v=>v.pointer===pointer[0]));
    assert.ok(work,r.locator);
    assert.ok(key(r.edition).includes(key(work.translator)),r.locator);
  }
  const dispute=devotionalReports.find(r=>r.locator==="2/2/60/2");
  assert.ok(dispute);
  assert.match(dispute.description,/Majlisī[^.]*majhūl[^.]*12\/449/);
  assert.match(dispute.description,/Behbūdī[^.]*ṣaḥīḥ[^.]*1\/149/);
});

test("Arabic, diacritics and common spellings retrieve the same devotional titles",()=>{
  for(const [id,latin,arabic] of [
    ["dua-kumayl",["Duʿāʾ Kumayl","Duaa Kumail","Komeil"],["دعاء كميل","دُعَاء كُميل"]],
    ["ziyarat-ashura",["Zīyārat ʿĀshūrāʾ","Ziarat Ashoura"],["زيارة عاشوراء","عَاشُورَاء"]]
  ] as const){
    for(const q of [...latin,...arabic])assert.ok(findTexts(q).texts.some(t=>t.id===id),q);
    for(const q of latin)assert.ok(findTexts(q).entries.some(t=>t.id===id),q);
  }
  assert.deepEqual(findTexts(""),{entries:researchGuides,texts:devotions});
  const punctuation=findTexts("!!!");
  assert.equal(punctuation.entries.length+punctuation.texts.length,0);
});

test("exact identifiers exclude adjacent reports with shared digits",()=>{
  for(const r of devotionalReports){
    const {entries,texts}=findTexts(r.locator);
    assert.deepEqual(entries.map(g=>g.locator),[r.locator],r.locator);
    assert.equal(texts.length,0,r.locator);
  }
  assert.deepEqual(findTexts("٢/٢/٦٠/٢").entries.map(g=>g.locator),["2/2/60/2"]);
  assert.deepEqual(findTexts("24/2/71/999"),{entries:[],texts:[]});
});

test("Quran searches find linked verses, including Arabic input",()=>{
 const {entries}=findTexts("٣ : ٦١");
 assert.ok(entries.some(e=>e.id==="uyun-akhbar-al-rida"));
 assert.ok(entries.every(e=>e.verses.includes("3:61")));
 assert.deepEqual(findTexts("٢٤.٢.٧١.٣"),findTexts("24/2/71/3"));
});
