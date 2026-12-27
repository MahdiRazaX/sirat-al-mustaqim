import {test} from "node:test";
import assert from "node:assert/strict";
import {stories,storySources} from "../../apps/web/lib/stories";
import {topics} from "../../apps/web/lib/topics";
import {people} from "../../apps/web/lib/history";
import {chapters} from "../../apps/web/lib/chapters";
import {listVolume, parsePointer} from "../../apps/web/lib/library";

test("stories have stable anchors, in-range verses and locatable editions",()=>{
  const allKeys=new Set<string>();
  const hosts=["sunnah.com","thaqalayn.com","ablibrary.net","www.iranicaonline.org","al-islam.org","quran.com"];
  const used=new Set<string>();
  assert.deepEqual(stories.map(s=>s.id),["mubahilah","karbala","prophet"]);
  for(const s of stories){
    assert.ok(topics.some(t=>t.id===s.study));
    for(const p of s.people)assert.ok(people.some(n=>n.id===p),p);
    const traditions=new Set<string>();
    const entries=s.chapters.flatMap(c=>c.entries);
    assert.equal(s.chapters.length,4);
    for(const entry of entries){
      const anchor=s.id+"#"+entry.id;
      assert.ok(!allKeys.has(anchor),anchor);
      assert.match(entry.id,/^[a-z]+(-[a-z]+)*$/);
      allKeys.add(anchor);
      assert.ok(entry.narrative.length>=90&&entry.reading.length>=90,anchor);
      assert.ok(entry.sources.length>0&&entry.sources.length===new Set(entry.sources).size,anchor);
      if(entry.study)assert.ok(topics.some(t=>t.id===entry.study),anchor);
      const [chapter,verse]=entry.verse.split(":").map(Number);
      assert.ok(chapters[chapter-1]&&verse>0&&verse<=chapters[chapter-1].ayahCount,anchor);
      for(const key of entry.sources){
        const r=storySources[key], url=new URL(r.url);
        assert.ok(r.edition&&r.title&&r.locator&&hosts.includes(url.hostname)&&url.protocol==="https:",anchor);
        if(r.edition==="Thaqalayn"){
          assert.deepEqual(listVolume(parsePointer(r.locator),1).ids,[r.locator]);
          assert.equal(url.pathname,"/hadith/"+r.locator);
        }
        used.add(key);
        traditions.add(r.tradition);
      }
    }
    assert.ok(traditions.has("Sunni")&&traditions.has("Twelver Shia"));
  }
  assert.equal(allKeys.size,44);
  assert.equal(used.size,Object.keys(storySources).length);
  assert.equal(used.size,new Set(Object.values(storySources).map(r=>r.url)).size);
});

test("Mubāhalah and Karbala retain source variants and distinguish the relevant witnesses",()=>{
  const get=(story:string,id:string)=>stories.find(s=>s.id===story)!.chapters.flatMap(c=>c.entries).find(p=>p.id===id)!;
  const dates=get("mubahilah","invitation");
  assert.match(dates.reading,/24 or 25/);
  assert.ok(dates.sources.includes("light"));
  assert.deepEqual(get("mubahilah","summons").sources,["summons","second"]);
  assert.deepEqual(get("karbala","negotiation").sources,["i87","t313"]);
  assert.deepEqual(get("karbala","kufa").sources,["anas","i114","i115"]);
  assert.deepEqual(get("prophet","husayn").sources,["street","bond","ziyarat"]);
  assert.match(get("prophet","ibrahim").reading,/weak/);
});
