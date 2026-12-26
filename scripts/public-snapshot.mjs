import {readFile,writeFile} from "node:fs/promises";
import {join} from "node:path";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
import pg from "pg";
const {destination}=JSON.parse(await readFile("outputs/VERCEL-READER-SOURCE.json","utf8"));
const url=new URL(process.env.SIRAT_DATABASE_URL);
assert.equal(url.username,"sirat_api");
url.searchParams.set("sslmode","verify-full");
const c=new pg.Client({connectionString:url.href});
try {
  await c.connect();
  await c.query("BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY");
  const editions=(await c.query("select sirat_editions.current_notes() notes")).rows[0].notes;
  const reviews=JSON.parse(await readFile("research/editions/reviews.json","utf8"));
  assert.equal(editions.length,50);
  for(const r of editions) assert.deepEqual(r.analysis,reviews.find(x=>x.id===r.id).analysis);
  const chapters=(await c.query(`WITH chapters AS MATERIALIZED (
    SELECT n,sirat_sources.quran_source_preview(n,NULL) a FROM generate_series(1,114) n)
    SELECT a,sirat_sources.quran_english_preview(a->'source'->>'importId',n,NULL) e FROM chapters ORDER BY n`)).rows;
  const {source,surahs}=chapters[0].a;
  const {verses:initial,...english}=chapters[0].e;
  assert.equal(initial.length,7);
  assert.equal(source.sha256,"6933e133dd56db778c801bf738848454e43648105a151e8d84d86a7cae39ec5f");
  assert.equal(english.sha256,"138b00041d6013f2dd96e84038529044da53748e8c534942af37edd2a4ca3eb5");
  const verses=[];
  for(const {a,e} of chapters){
    assert.deepEqual(a.source,source);
    assert.equal(a.verses.length,e.verses.length);
    for(const [i,v] of a.verses.entries()){
      const {surah,ayah,text,textSha256,locator}=v;
      assert.equal(createHash("sha256").update(text).digest("hex"),textSha256);
      assert.equal(surah,e.verses[i].surah);
      assert.equal(ayah,e.verses[i].ayah);
      verses.push({surah,ayah,text,textSha256,locator,en:e.verses[i].text});
    }
  }
  assert.equal(new Set(verses.map(v=>v.surah+":"+v.ayah)).size,6236);
  console.log(source.title,source.sha256,source.license,english.license,Object.keys(english));
  await writeFile(join(destination,"apps/web/lib/edition.json"),JSON.stringify({source,surahs,english,verses,editions}));
  // Keep the link-only series outside the licensed snapshot when refreshing the original fifty.
  const current=JSON.parse(await readFile("research/editions/catalogue.json","utf8"));
  const additions=current.filter(entry=>!editions.some(e=>e.id===entry.id));
  assert.equal(additions.length,50);
  await writeFile("research/editions/catalogue.json",JSON.stringify([...editions,...additions],null,2)+"\n");
}finally{await c.end();}
