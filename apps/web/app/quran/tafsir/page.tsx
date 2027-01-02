import Link from "next/link";
import {verseIndex,dalalahContextRefs} from "../../../lib/verse-evidence";
import {studies} from "../../../lib/theme-studies";
import {evidenceKey} from "../../../lib/evidence-search";
import {quranStories} from "../../../lib/quran-stories";
import {topics} from "../../../lib/topics";
import books from "../../../lib/turath-books.json";
import expandedBooks from "../../../lib/phase2-books.json";
import {chapters} from "../../../lib/chapters";
import supplemental from "../../../lib/supplemental-sources.json";
import householdLives from "../../../lib/life-stories.json";
import {observances} from "../../../lib/prophet-observances";
import {evidenceItems} from "../../../lib/prophet-evidence";

export const metadata={title:"Tafsir by verse",alternates:{canonical:"/quran/tafsir/"}};
const index=verseIndex();
const close=index.filter(r=>r.note);
const thematicRefs=new Set(studies.flatMap(s=>s.verses));
const closeRefs=new Set(close.map(r=>r.ref));
const completeThemes=studies.filter(s=>s.verses.every(ref=>closeRefs.has(ref))).length;
const completeBooks=books.filter(b=>b.verses.every(ref=>closeRefs.has(ref))).length;
const completeExpanded=expandedBooks.filter(b=>b.verses.every(ref=>closeRefs.has(ref))).length;
const bookRefs=new Set([...books,...expandedBooks].flatMap(b=>b.verses));
const totalVerses=chapters.reduce((sum,c)=>sum+c.ayahCount,0);
const prophetStories=quranStories.filter(s=>s.categories.includes("prophets"));
const coveredProphets=prophetStories.filter(s=>closeRefs.has(s.focus)).length;
const coveredStories=quranStories.filter(s=>closeRefs.has(s.focus)).length;
const directComparisons=close.filter(r=>r.note?.sunni&&r.note?.shia).length;
const supplementalTafsir=supplemental.filter(r=>r.kind==="Tafsir");
const locatorOnly=supplementalTafsir.filter(r=>/Verse locator|locator-only/i.test(r.note||"")).length;
const reviewedSupplemental=new Set(close.flatMap(r=>r.note?.supplementalContext??[]).filter(r=>supplementalTafsir.some(s=>s.id===r.id&&/Verse locator|locator-only/i.test(s.note||""))).map(s=>s.id));
const biographyRefs=new Set(Object.values(householdLives).flatMap(life=>life.periods.flatMap(p=>p.verses)));
const calendarRefs=new Set(observances.flatMap(o=>o.verses??[]));
const prophetEvidenceRefs=new Set(evidenceItems.flatMap(e=>e.verses));
const subjects=[
 ["Prophets and Karbala · evidence questions and distinct interpretations",["2:249", "2:250", "2:251", "3:52", "5:27", "5:28", "5:29", "6:87", "7:124", "7:125", "7:126", "11:37", "11:40", "11:54", "11:55", "11:56", "11:81", "11:84", "11:85", "11:86"]],
 ["Calendar-linked verses · worship, history and date limitations",["97:1","97:3","97:4","97:5","44:3","96:5","74:2","112:1","2:183","2:189","6:160","2:198","2:199","3:96","79:30","22:28","22:37","37:102","37:107","40:60","30:21","17:70","5:31","3:123","8:9","3:152","3:170","9:108","110:1"]],
 ["Household biographies · historical context and reported applications",["93:6","93:9","96:1","96:2","96:3","9:40","48:25","48:27","17:81","34:49","3:144","3:139","3:140","33:41","16:91","2:271","2:125","28:6","2:260","5:101"]],
 ["Remaining book-linked verses · completed catalogue focal coverage",["1:1","1:2","27:30","36:82","36:83","2:170","9:119","13:11","10:31","84:7","84:8","99:7","99:8","80:1","80:2","2:143","4:41","3:2","3:121","48:1","2:178","17:36","19:7"]],
 ["Additional book guides · interpretation, kinship, property and stewardship",["11:73","59:6","59:7","15:9","4:46","3:7","16:125","8:61","16:43","12:55","3:169","48:18"]],
 ["Revelation, faith, mercy and the serene soul",["42:51","26:193","26:194","6:59","49:14","7:156","13:28","16:78","25:74","89:27","3:8","19:87"]],
 ["Ethical conduct · patience, prayer and responsibility",["2:45","2:153","2:286","4:1","16:90","17:23","20:114","21:107","29:45","41:34","59:18","67:2"]],
 ["Quran narratives · testimony, faith and generosity",["19:25","66:11","27:32","68:24","2:259","18:95","58:1","76:8","18:35","28:77","40:28","105:1","85:7","36:20","7:164","14:24","2:261"]],
 ["Lives of the prophets · focal passages",["2:31","19:56","7:69","7:73","7:82","11:71","12:86","12:4","21:83","7:85","21:85","38:23","27:19","37:125","6:86","21:87","19:30","33:40"]],
 ["Original book guides · belief, Luqmān, Sabaʾ and inheritance",["2:256","2:257","31:12","31:13","31:14","31:15","31:16","31:17","31:18","31:19","34:18","34:19","35:31","35:32","35:33"]],
 ["The Messenger’s example, kinship and communal duties",["33:46","33:21","33:57","17:26","3:102","3:104"]],
 ["Opening letters and the Book’s authority",["2:2","3:1","29:1","30:1","31:1","32:1","42:1","42:2"]],
 ["The unseen, disclosure and the limits of knowledge",["2:4","10:20","72:26","72:27"]],
 ["Provision and inspiration in creation",["16:66","28:7"]],
 ["Light, the unseen, inspiration and the promised future",["24:35","24:36","57:12","16:68","16:69","2:1","2:3","6:158","67:30","61:9"]],
 ["Revealed light, double reward and prophetic character",["64:8","68:4","7:157","7:158","57:28","28:52","28:53","28:54","57:13","66:8"]],
 ["Descent through a mother and prophetic families",["6:84","6:85","16:72"]],
 ["The Quran and the Twelve Imams · focal passages",["58:12","3:134","39:18","2:164","19:12","41:17","18:19","11:46","58:13","33:22","33:24","3:133","39:17","2:163","3:60","19:13","19:14","19:15","46:15","17:15","20:134","18:20","11:42","11:43","11:44","11:45","12:8","12:9","12:10","12:89","12:91","12:92"]],
 ["Debt, obligations and legal distinctions",["2:282","4:24","8:41","5:5","65:1","5:89"]],
 ["The Hour, Jesus and the Qāʾim",["7:187","4:159","43:61"]],
 ["Oppression, justice, allegiance and lineage",["28:4","5:56","4:40","4:97","48:10","33:5"]],
 ["Prophetic speech, kin and household responsibilities",["26:214","26:215","53:3","53:4","69:44","33:32","33:34"]],
 ["Purification, prayer and fasting",["5:6","4:43","17:78","4:101","4:102","73:20","2:187"]],
 ["The opening prayer, righteousness and repentance",["1:5","1:6","1:7","2:177","2:186","39:53"]],
 ["Divine appointment",["2:30","2:124","38:26"]],
 ["The Prophet’s household",["3:61","5:55","33:33","42:23"]],
 ["The promised inheritance",["24:55","28:5","21:105"]],
 ["Guidance and explanation",["16:44","21:73","32:24"]],
 ["Authority and covenant",["4:58","4:59","4:83","5:12","5:67"]],
 ["Unity, precedence and completion",["3:103","33:6","5:3"]],
 ["Moses, Aaron and the Tradition of Rank",["7:142","20:29","20:30","20:32"]],
 ["Inheritance and Fāṭimah’s Fadak claim",["19:6","27:16","4:7"]],
 ["Trust, promises and reconciliation",["49:6","49:9","19:54","33:23"]],
 ["Justice and impartial testimony",["4:135","5:8"]],
 ["Consultation and authority",["3:159","42:38"]],
 ["The promised future and return",["9:33","27:83"]],
 ["Najrān, shared terms and the limits of obedience",["3:59","3:64","9:31"]],
 ["Conduct, pardon and covenant",["3:155","9:101","59:10","60:1","24:11","5:13"]],
 ["Intercession, divine incomparability and proclamation",["2:255","20:109","42:11","5:99"]]
] as const;
// Every extended reading must remain visible, including a future reading not yet assigned a subject.
const groupedRefs=new Set<string>(subjects.flatMap(([,refs])=>[...refs]));
const otherRefs=close.filter(r=>!groupedRefs.has(r.ref)).map(r=>r.ref);
const visibleSubjects:readonly (readonly [string,readonly string[]])[]=otherRefs.length?[...subjects,["Other close readings",otherRefs]]:subjects;
export default async function TafsirIndex({searchParams}:{searchParams:Promise<{q?:string}>}){
 const params=await searchParams;
 const q=typeof params.q==="string"?params.q.trim().slice(0,100):"";
 const ref=q.replace(/[٠-٩]/g,d=>String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[۰-۹]/g,d=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));
 const words=evidenceKey(q).split(" ").filter(Boolean);
 const rows=index.filter(r=>{
  if(/^\d+:\d+$/.test(ref))return ref===r.ref;
  const content=evidenceKey([r.ref,r.surah,r.note?.title,r.note?.context,r.note?.test,
   ...r.questions.flatMap(t=>[t.name,...t.aliases]),...r.readings.flatMap(t=>[t.title,t.search])].join(" "));
  return words.every(w=>content.includes(w));
 });
 return <article className="ve-index">
  <Link href="/quran/">← All surahs</Link>
  <header>
   <small>Quran · Comparative reading</small>
   <h1>Tafsir by verse</h1>
   <p>Begin with a passage. Compare the commentaries, trace the reports and see which questions remain open.</p>
  </header>
  <form action="/quran/tafsir/" role="search">
   <label htmlFor="taf-query">Verse, surah or topic</label>
   <div><input id="taf-query" name="q" dir="auto" defaultValue={q} placeholder="3:61, al-Qāʾim, authority…" maxLength={100}/><button>Search</button></div>
  </form>
  <aside className="taf-coverage" aria-label="Tafsir coverage"><strong>{close.length} in-context close readings</strong><p>{completeThemes} of {studies.length} thematic readings have a close reading for every linked passage ({[...thematicRefs].filter(ref=>closeRefs.has(ref)).length} of {thematicRefs.size} distinct verses). This is coverage of those guides, not of the whole Quran.</p><p>{completeBooks} of {books.length} original book guides have an in-context close reading at every linked verse. {completeExpanded} of {expandedBooks.length} expanded book guides also have notes at every linked verse ({[...bookRefs].filter(ref=>closeRefs.has(ref)).length} of {bookRefs.size} distinct book-linked verses). These counts refer to verse notes, not book passage comparisons or whole-book reviews.</p><p>{[...biographyRefs].filter(ref=>closeRefs.has(ref)).length} of {biographyRefs.size} distinct verses linked in the fourteen household life chapters have standalone close readings. A biographical association is not necessarily a reported occasion of revelation.</p><p>{[...calendarRefs].filter(ref=>closeRefs.has(ref)).length} of {calendarRefs.size} distinct verses linked in the current connected calendar readings have standalone notes. These connections provide context, not proof of an observed or historical date.</p><p>{[...prophetEvidenceRefs].filter(ref=>closeRefs.has(ref)).length} of {prophetEvidenceRefs.size} distinct verses in the Prophets and Imam Ḥusayn evidence questions have standalone notes. These distinguish Quranic speech, transmitted applications and editorial parallels.</p><p>{[...dalalahContextRefs].filter(ref=>closeRefs.has(ref)).length} of {dalalahContextRefs.size} distinct verses in the extended Dalālah guides’ context comparisons have standalone notes. A word-form or root comparison is not a reported application of the verse.</p><p>{coveredProphets} of {prophetStories.length} prophet narratives and {coveredStories} of {quranStories.length} Quran narrative guides have a close reading at their focal verse. This does not imply coverage of every linked passage.</p><p>{close.length} of {totalVerses.toLocaleString("en-US")} Quran verses ({(100*close.length/totalVerses).toFixed(2)}%) have standalone in-context notes; {(totalVerses-close.length).toLocaleString("en-US")} do not. {directComparisons} include separate Sunni and Twelver Shia commentary fields. The library also records {supplementalTafsir.length} supplemental tafsir leads, including {locatorOnly} locator-only source records. {reviewedSupplemental.size} of those now have an in-context supplemental audit in the close readings; {locatorOnly-reviewedSupplemental.size} still lack one. Source records tied to Mizan dossiers remain unchanged. A locator is a reading lead, not an in-context quotation or an independent witness.</p></aside>
  {!q&&<section>
   <h2>{close.length} close readings</h2>
   <p>Read Ibn Kathīr and Nūr al-Qurʾān side by side. Each page separates the surrounding verses, the two commentaries and the inference drawn from reports.</p>
   <div className="ve-groups">{visibleSubjects.map(([label,refs])=><section key={label}>
    <h3>{label}</h3>
    {refs.map(ref=>{
     const row=close.find(x=>x.ref===ref);
     return row?<Link key={ref} prefetch={false} href={row.href}><small>{ref} · {row.surah}</small>{row.note.title} →</Link>:null;
    })}
   </section>)}</div>
  </section>}
  <section>
   <h2>{q?rows.length+(rows.length===1?" match for “":" matches for “")+q+"”":"Passages in Quran order"}</h2>
   {q?<Link href="/quran/tafsir/">Clear search</Link>:<p>{topics.length} Mizan questions and {studies.length} thematic readings share some verses. A related passage gives context. External lookup links alone are excluded from this index.</p>}
   {rows.length===0&&<p>There is no matching entry here. <Link href={"/explore/?q="+encodeURIComponent(q)}>Search the full Quran →</Link></p>}
   <ol>{rows.map(row=><li key={row.ref}>
    <Link prefetch={false} href={row.href}><span>{row.ref} · {row.surah}</span>
     <span>{[row.note?.title,...row.questions.map(t=>t.name),...row.readings.map(t=>(t.verses[0]===row.ref?"Reading · ":"Related passage · ")+t.title)].filter(Boolean).join(" / ")}</span>
    </Link>
   </li>)}</ol>
  </section>
  <small>Original AI analysis · Independent review pending</small>
 </article>;
}
