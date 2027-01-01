import {test} from "node:test";
import assert from "node:assert/strict";
import {monthLength,localHijri,daylight} from "../../apps/web/lib/hijri";
import {dates,linkedDate} from "../../apps/web/lib/calendar-index";
import {calendarSources} from "../../apps/web/lib/prophet-observances";
import {guidePath,researchGuides} from "../../apps/web/lib/turath-paths";
import {household} from "../../apps/web/lib/household";
import {prophetRecords} from "../../apps/web/lib/prophet-records";
import {passageBounds} from "../../apps/web/app/prophets/references";

test("calculated day labels round-trip across leap years and time zones",()=>{
 const intl=new Intl.DateTimeFormat("en-u-ca-islamic-civil",{timeZone:"UTC",day:"numeric",month:"numeric",year:"numeric"});
 for(let y=1430;y<1460;y++)for(let m=1;m<=12;m++){
  const last=monthLength(y,m);
  assert.ok(last===29||last===30);
  for(const d of [1,last]){
   const label=daylight(y,m,d);
   const parts=intl.formatToParts(label);
   for(const [key,n] of [["year",y],["month",m],["day",d]] as const)assert.equal(Number(parts.find(p=>p.type===key)?.value),n);
   assert.deepEqual(localHijri(label,"UTC"),{year:y,month:m,day:d});
  }
  assert.throws(()=>daylight(y,m,last+1));
 }
 assert.equal(daylight(1447,12,24).toISOString().slice(0,10),"2026-06-10");
 const day=(t:string,zone="America/Toronto")=>localHijri(new Date(t),zone);
 assert.notDeepEqual(day("2026-06-10T03:59Z"),day("2026-06-10T04:00Z"));
 assert.notDeepEqual(day("2026-06-10T04:00Z"),day("2026-06-10T04:00Z","America/Vancouver"));
 assert.deepEqual(day("2026-03-08T06:59Z"),day("2026-03-08T07:00Z"));
 assert.deepEqual(day("2026-11-01T05:59Z"),day("2026-11-01T06:00Z"));
});

test("calendar dates retain source locators, linked people, studies and readings",()=>{
 assert.equal(new Set(dates.map(r=>r.id)).size,dates.length);
 assert.equal(new Set(dates.map(r=>r.month)).size,12);
 assert.equal(new Set(dates.flatMap(r=>r.people??[])).size,household.length);
 for(const item of dates){
  assert.match(calendarSources[item.source].url,/^https:\/\//);
  assert.ok(item.locator.length>7);
  if(item.additionalSource)assert.ok(calendarSources[item.additionalSource.source]&&item.additionalSource.locator);
  assert.ok(item.day>0&&item.day<=monthLength(1448,item.month));
  const {links}=linkedDate(item);
  assert.equal(links.length,[item.studies,item.people,item.verses,item.prophets].reduce((n,a)=>n+(a?.length??0),0)+Number(!!item.event)+Number(!!item.reading),item.id);
  assert.equal(new Set(links.map(l=>l.href)).size,links.length);
  for(const ref of item.verses??[])passageBounds(ref);
  if(item.reading?.startsWith("/turath/reading/"))assert.ok(researchGuides.some(g=>guidePath(g)===item.reading),item.reading);
  if(item.related)assert.ok(dates.find(r=>r.related===item.related&&r.id!==item.id));
 }
 assert.deepEqual(dates.filter(r=>r.related==="mawlid").map(r=>r.day),[12,17]);
 assert.ok(dates.filter(r=>r.month===9&&r.day===21).length>=2);
});

test("every prophetic chapter links to a bounded passage and an individual verse",()=>{
 assert.equal(new Set(prophetRecords.map(r=>r.id)).size,25);
 const verses=new Set<string>();
 for(const life of prophetRecords){
  assert.ok(life.arabic&&life.chapters.length&&life.intro);
  for(const chapter of life.chapters){
   assert.ok(chapter.title&&chapter.summary&&chapter.passages.length);
   for(const ref of chapter.passages){
    const {surah,first,last}=passageBounds(ref);
    for(let i=first;i<=last;i++)verses.add(surah+":"+i);
   }
  }
 }
 assert.ok(verses.has("3:61")&&verses.has("28:7")&&verses.has("12:93")&&verses.size>=478);
 assert.throws(()=>passageBounds("3:61-212"));
});

import {furtherPassages} from "../../apps/web/lib/prophet-passages";
import {readingPaths} from "../../apps/web/lib/prophet-paths";
import {evidenceItems} from "../../apps/web/lib/prophet-evidence";
import {topics} from "../../apps/web/lib/topics";
import {stories} from "../../apps/web/lib/stories";
import {notesById,termPath} from "../../apps/web/lib/words";
import {calendarLink} from "../../apps/web/lib/calendar-index";

function verseKeys(passages:string[]){
 return passages.flatMap(ref=>{
  const {surah,first,last}=passageBounds(ref);
  return Array.from({length:last-first+1},(_,i)=>surah+":"+(first+i));
 });
}

test("the 31 readings index 344 distinct verses and preserve the separate 25-life timeline",()=>{
 const profiles=["adam","shith","idris","nuh","hud","salih","ibrahim","yusuf","musa","dawud","sulayman","yunus","zakariyya","yahya","isa","muhammad","lut","ishaq","ayyub","shuayb","dhul-kifl","ilyas","alyasa"];
 const ids=[...profiles,"hurr","pregnancy","water","migration","night","shirt","sacrifice","loyalty"];
 assert.deepEqual(Object.keys(furtherPassages),ids);
 assert.deepEqual(readingPaths.map(p=>p.id),ids);
 const lives=new Set(prophetRecords.map(p=>p.id));
 assert.equal(lives.size,25);
 assert.ok(!lives.has("shith"));
 const distinct=new Set<string>();
 for(const path of readingPaths){
  const refs=verseKeys(furtherPassages[path.id]);
  assert.equal(new Set(refs).size,refs.length,path.id);
  for(const ref of refs)distinct.add(ref);
  assert.ok(path.title.trim()&&path.question.endsWith("?"),path.id);
  assert.equal(new Set(path.lives).size,path.lives.length,path.id);
  for(const life of path.lives)assert.ok(lives.has(life),path.id+" → "+life);
  if(path.id==="shith"){
   assert.deepEqual([path.lives,refs,path.evidence],[[],[],[]]);
   assert.match(path.question,/unnamed/);
  }else{
   assert.ok(refs.length,path.id);
   if(profiles.includes(path.id))assert.ok(path.lives.includes(path.id),path.id);
  }
 }
 assert.equal(distinct.size,344);
 assert.equal(new Set([...distinct].map(v=>v.split(":")[0])).size,27);
 assert.deepEqual(new Set(readingPaths.flatMap(p=>p.lives)),lives);
 assert.deepEqual(readingPaths.filter(p=>!p.evidence.length).map(p=>p.id),["shith"]);
 const timeline=verseKeys(prophetRecords.flatMap(p=>p.chapters.flatMap(c=>c.passages)));
 assert.equal(new Set([...distinct,...timeline]).size,600);
 // These are book volume and page numbers in the source register.
 for(const ref of ["2:187","2:188","4:85"])assert.ok(!distinct.has(ref),ref);
 assert.ok(!verseKeys(furtherPassages.zakariyya).includes("46:15"));
 assert.deepEqual(furtherPassages.pregnancy,["46:15"]);
});

test("each of the 26 evidence groups is reachable from a reading with a shared passage",()=>{
 const items=new Map(evidenceItems.map(item=>[item.id,item]));
 assert.equal(evidenceItems.length,26);
 assert.equal(items.size,26);
 assert.deepEqual(new Set(readingPaths.flatMap(p=>p.evidence)),new Set(items.keys()));
 for(const path of readingPaths){
  const refs=new Set(verseKeys(furtherPassages[path.id]));
  assert.equal(new Set(path.evidence).size,path.evidence.length,path.id);
  for(const id of path.evidence){
   const item=items.get(id);
   assert.ok(item,path.id+" → "+id);
   assert.ok(item.verses.some(ref=>refs.has(ref)),path.id+" → "+id);
  }
 }
 assert.deepEqual(items.get("PH-MUS-01")?.verses,["28:21","28:22"]);
 assert.equal(items.get("PH-TAL-01")?.kind,"Thematic comparison");
 assert.equal(items.get("PH-HUR-01")?.kind,"Thematic comparison");
 assert.equal(items.get("PH-YUS-01")?.kind,"Thematic comparison");
 assert.equal(items.get("PH-MUB-01")?.kind,"Identification");
 const additions=["PH-ADM-01","PH-IDR-01","PH-HUD-01","PH-SAL-01","PH-SUL-01","PH-LUT-01","PH-ISH-01","PH-AYY-01","PH-SHU-01","PH-KIF-01","PH-ILY-01","PH-YAS-01"];
 for(const id of additions){
  const item=items.get(id)!;
  assert.equal(item.kind,"Thematic comparison",id);
  assert.ok(item.sources.some(([label])=>label.startsWith("Ibn Kathīr")),id);
  assert.ok(item.sources.some(([label])=>label.startsWith("Nūr al-Qurʾān")),id);
 }
 assert.match(items.get("PH-SAL-01")!.reading,/not al-Ḥusayn/);
 assert.match(items.get("PH-ISH-01")!.reading,/not two independent Companion witnesses/);
 assert.match(items.get("PH-KIF-01")!.limit,/full page could not be opened/);
 assert.match(items.get("PH-YAS-01")!.limit,/distinct from designation/);
});

test("evidence links resolve to known reader destinations or individual HTTPS source locators",()=>{
 const routes=new Set([
  ...topics.map(t=>"/mizan/"+t.id+"/"), ...dates.map(d=>calendarLink(d.id)),
  ...prophetRecords.map(p=>"/prophets/"+p.id+"/"), ...household.map(p=>p.href),
  ...stories.map(s=>"/turath/stories/"+s.id+"/"), ...Array.from(notesById.keys(),termPath)
 ]);
 const hosts=new Set(["thaqalayn.com","sunnah.com","najafdesertlibrary.com","babelmadina.com",
  "download.almohsinlibrary.com","lib.rafed.net","books.rafed.net","madarek.al-7awza.org","quran.com","quran.ksu.edu.sa","al-islam.org"]);
 for(const item of evidenceItems){
  assert.match(item.id,/^(?:PH|TH)-[A-Z]+-\d{2}$/);
  assert.ok(item.title.trim()&&item.reading.trim()&&item.limit.trim(),item.id);
  assert.ok(item.verses.length&&item.sources.length,item.id);
  for(const ref of item.verses)assert.deepEqual(verseKeys([ref]),[ref]);
  const seen=new Set<string>();
  for(const [label,href] of item.sources){
   assert.ok(label.trim()&&!seen.has(href),item.id+" → "+href);
   seen.add(href);
   if(href.startsWith("/"))assert.ok(routes.has(href),item.id+" → "+href);
   else{
    const url=new URL(href);
    assert.equal(url.protocol,"https:",href);
    assert.ok(hosts.has(url.host)&&!url.username&&!url.password,href);
    assert.ok(url.pathname!=="/"&&!/\s/.test(href),href);
    if(url.pathname.endsWith(".pdf"))assert.match(url.hash,/^#page=[1-9]\d*$/);
   }
  }
 }
});
