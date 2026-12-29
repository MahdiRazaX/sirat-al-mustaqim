// The input is a privately held owner export. Only catalogue metadata is public.
// Usage: node scripts/calendar/compile.mjs /path/to/Shia-Calendar-All-Data.md [--release]
import {mkdir, readFile, writeFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";

const release=process.argv.includes("--release");
const args=process.argv.slice(2).filter(a=>a!=="--release");
assert.equal(args.length,1,"Supply the path to the original export and optionally --release");
const source=await readFile(args[0],"utf8");
assert.equal(createHash("sha256").update(source).digest("hex"),
  "8fb613390f9960fc2369dfc6edfaaab7de80c55065938065a6ed633d35534f2b",
  "Unexpected revision. Review changed rules, order, labels and evidence before importing another file.");

// Deliberately stable links and neutral short labels, ordered by the pinned catalogue.
// The dated output and the private archive must never serve as additional definitions.
const labels=`
new-year|Islamic New Year
karbala-arrival|Arrival at Karbala
karbala-water|Water at Karbala
tasua|Tāsūʿāʾ
ashura|ʿĀshūrāʾ
habib-zuhayr|Ḥabīb and Zuhayr
ziyarat-ashura|Ziyārat ʿĀshūrāʾ
karbala-burial|Burial at Karbala
ziyarat-husayn|Ziyārat of Imam al-Ḥusayn
sajjad-passing|Passing of Imam Zayn al-ʿĀbidīn
ruqayya|Lady Ruqayyah
kadhim-birth|Birth of Imam Mūsā al-Kāẓim
hasan-passing|Passing of Imam al-Ḥasan
nahrawan|Battle of Nahrawān
rida-passing|Passing of Imam al-Riḍā
arbaeen|Arbaʿīn
ziyarat-arbaeen|Ziyārat Arbaʿīn
hujr|Ḥujr ibn ʿAdī
prophet-hasan|The Prophet and Imam al-Ḥasan
askari-passing|Passing of Imam al-ʿAskarī
eid-zahra|Eid al-Zahrāʾ
minor-occultation|Minor Occultation
hijrah|Hijrah to Medina
sadiq-birth|Birth of Imam al-Ṣādiq
prophet-birth|Birth of Prophet Muḥammad
masjid-nabi|The Prophet’s Mosque
khadija-marriage|Marriage of the Prophet and Khadījah
uways|Uways al-Qaranī
hakima-birth|Birth of Lady Ḥakīmah
askari-birth|Birth of Imam al-ʿAskarī
fatima-rabi|Fāṭimah al-Zahrāʾ · first account
masuma-passing|Passing of Fāṭimah al-Maʿṣūmah
ziyarat-masuma-rabi|Ziyārat of Fāṭimah al-Maʿṣūmah
jabir|Jābir ibn ʿAbd Allāh
nargis-birth|Birth of Lady Nargis
zaynab-birth|Birth of Lady Zaynab
siffin|Battle of Ṣiffīn
jamal|Battle of the Camel
fatima-jumada-awwal|Fāṭimah al-Zahrāʾ · second account
umm-kulthum-birth|Birth of Umm Kulthūm
fatima-jumada-thani|Fāṭimah al-Zahrāʾ · third account
kumayl|Kumayl ibn Ziyād
umm-banin|Umm al-Banīn
fatima-birth|Birth of Fāṭimah al-Zahrāʾ
miqdad|Miqdād ibn al-Aswad
baqir-birth|Birth of Imam al-Bāqir
hadi-birth|Birth of Imam al-Hādī
hadi-passing|Passing of Imam al-Hādī
jawad-birth|Birth of Imam al-Jawād
raghaib|Laylat al-Raghāʾib
rajab-white-13|White Days · first day
ali-birth|Birth of Imam ʿAlī
rajab-white-14|White Days · second day
rajab-white-15|White Days · third day
zaynab-passing|Passing of Lady Zaynab
dua-ummdawud|Duʿāʾ Umm Dāwūd
isa-birth|Birth of Prophet ʿĪsā
ziyarat-ali|Ziyārat of Imam ʿAlī
kadhim-passing|Passing of Imam Mūsā al-Kāẓim
first-revelation|First revelation
mabath|Mabʿath
husayn-birth|Birth of Imam al-Ḥusayn
abbas-birth|Birth of al-ʿAbbās
sajjad-birth|Birth of Imam Zayn al-ʿĀbidīn
ali-akbar-birth|Birth of ʿAlī al-Akbar
mahdi-birth|Birth of Imam al-Mahdī
dua-kumayl|Duʿāʾ Kumayl
major-occultation|Major Occultation
ziyarat-husayn-shaban|Ziyārat of Imam al-Ḥusayn
ramadan|Start of Ramadan
salman|Salmān al-Fārisī
khadija-passing|Passing of Lady Khadījah
sakina-birth|Birth of Lady Sakīnah
mukhtar|Mukhtār al-Thaqafī
hasan-birth|Birth of Imam al-Ḥasan
badr|Battle of Badr
dua-jawshan|Duʿāʾ Jawshan Kabīr
qadr-19|Laylat al-Qadr · 19th night
ali-wounding|Wounding of Imam ʿAlī
mecca|Conquest of Mecca
qadr-21|Laylat al-Qadr · 21st night
ali-passing|Passing of Imam ʿAlī
dua-iftitah|Duʿāʾ al-Iftitāḥ
qadr-23|Laylat al-Qadr · 23rd night
malik-ashtar|Mālik al-Ashtar
eid-fitr|Eid al-Fiṭr
khandaq|Battle of the Trench
baqi|Jannat al-Baqīʿ
uhud|Battle of Uḥud
hamza|Ḥamzah ibn ʿAbd al-Muṭṭalib
abu-dharr|Abū Dharr al-Ghifārī
sadiq-passing|Passing of Imam al-Ṣādiq
masuma-birth|Birth of Fāṭimah al-Maʿṣūmah
ziyarat-masuma-qidah|Ziyārat of Fāṭimah al-Maʿṣūmah
ammar|ʿAmmār ibn Yāsir
rida-birth|Birth of Imam al-Riḍā
maytham|Maytham al-Tammār
dahw-al-ard|Daḥw al-Arḍ
jawad-passing|Passing of Imam al-Jawād
ibrahim-birth|Birth of Prophet Ibrāhīm
ali-fatima|Marriage of Imam ʿAlī and Fāṭimah
baqir-passing|Passing of Imam al-Bāqir
tarwiyah|Day of Tarwiyah
husayn-departure|Imam al-Ḥusayn leaves Mecca
arafah|Day of ʿArafah
dua-arafah|Duʿāʾ ʿArafah
muslim-hani|Muslim ibn ʿAqīl and Hāniʾ
eid-adha|Eid al-Aḍḥā
tashriq|Pilgrimage at Mina and Mecca
hadi-birth-dhul-hijjah|Birth of Imam al-Hādī · alternate date
ghadir|Eid al-Ghadīr
ziyarat-rida|Ziyārat of Imam al-Riḍā
bilal|Bilāl ibn Rabāḥ
mubahilah|Eid al-Mubāhalah
`.trim().split("\n").map(r=>r.split("|"));
const alternatives=[
  ["hasan-passing","prophet-hasan"],
  ["fatima-rabi","fatima-jumada-awwal","fatima-jumada-thani"],
  ["hadi-birth","hadi-birth-dhul-hijjah"],
  ["qadr-19","qadr-21","qadr-23"]
];

const lines=source.split("\n");
const begin=lines.indexOf("## Corrected Recurring Observance Catalog");
const end=lines.indexOf("## Timeline - All 25 Prophets and Twelve Imams");
const entries=[];
const months=[];
for(let i=begin;i<end;i++){
  const header=lines[i];
  if(header.startsWith("### "))months.push(header.slice(4));
  if(!header.startsWith("#### "))continue;
  const [id,title]=labels[entries.length];
  const fields=new Map();
  for(let j=i+1;j<end&&!lines[j].startsWith("#");j++){
    const match=lines[j].match(/^- ([^:]+): (.+)$/);
    if(match)fields.set(match[1],match[2]);
  }
  const rule=fields.get("Hijri recurrence");
  assert.ok(rule.endsWith(months.at(-1)));
  const category=fields.get("Category").match(/\(([a-z]+)\)$/)[1];
  const link=fields.get("Source");
  const url=link==="not recorded in the inherited catalog."?null:new URL(link);
  if(url)assert.equal(url.protocol,"https:");
  const variants=(alternatives.find(group=>group.includes(id))||[]).filter(other=>other!==id);
  entries.push({id,title,heading:header.slice(5),category,month:months.length,rule,line:i+1,
    arabic:fields.get("Arabic")??"",source:url?.href??null,variants,
    evening:rule.startsWith("Night of ")||rule==="First Thursday evening of Rajab"});
}
assert.equal(months.length,12);
assert.equal(labels.length,114);
assert.equal(new Set(entries.map(e=>e.id)).size,114);
assert.equal(entries.filter(e=>e.source).length,19);

// Calculate complete civil dates once, independently of a browser's time zone and
// support for Hijri calendars. Check every row against the supplied dated table.
const civil=new Intl.DateTimeFormat("en-GB",{
  year:"numeric",month:"numeric",day:"numeric",calendar:"islamic-civil",timeZone:"UTC",numberingSystem:"latn"
});
assert.equal(civil.resolvedOptions().calendar,"islamic-civil");
const periods=[];
const actual=[];
const step=86400000;
const iso=instant=>new Date(instant).toISOString().slice(0,10);
for(const e of entries)e.dates=[];
for(let t=Date.parse("2025-01-01");t<=Date.parse("2032-12-31");t+=step){
  const {day,month,year}=Object.fromEntries(civil.formatToParts(t).map(({type,value})=>[type,Number(value)]));
  if(day===1)periods.push({month,year,start:iso(t)});
  const current=periods.at(-1);
  assert.equal(current.month,month);
  assert.equal(current.year,year);
  current.end=iso(t);
  const last=civil.formatToParts(t+step).some(p=>p.type==="day"&&Number(p.value)===1);
  for(const e of entries.filter(e=>e.month===month)){
    const night=e.rule.startsWith("Night of ");
    if(e.rule==="First Thursday evening of Rajab"){
      // The table calls this a calendar day. The more specific recurrence
      // names Thursday evening, without a one-day offset or a clock time.
      if(day>7||new Date(t).getUTCDay()!==4)continue;
    }else if(e.rule==="Final day of Dhu al-Qi'dah"){
      if(!last)continue;
    }else if(e.rule!==(night?"Night of ":"")+day+" "+months[month-1])continue;
    const date=iso(t-(night?step:0));
    e.dates.push(date);
    actual.push([date,(night?"Night of ":"")+day+" "+months[month-1]+" "+year,e.heading]);
  }
}
const calendar=lines.slice(lines.indexOf("## Computed Gregorian Calendar"),lines.indexOf("## Maintenance and Provenance Notes"));
const expected=calendar.filter(l=>/^\| \d{4}-/.test(l)).map(line=>{
  const [date,hijri,,heading,timing]=line.split("|").slice(1,-1).map(cell=>cell.trim());
  assert.equal(timing,hijri.startsWith("Night of ")?"From local sunset":"Calendar day");
  return [date,hijri,heading];
});
assert.equal(expected.length,952);
assert.deepEqual(actual.sort(),expected.sort());
console.log("Matched all "+actual.length+" dates and named days across "+entries.length+" definitions.");

let selected=entries;
if(release){
  // Approval is explicit. A link inherited with a date does not confer review.
  const approved=new Set();
  for(const filename of ["occasion-sources","calendar-reviewed"]){
    const reviews=JSON.parse(await readFile("apps/web/lib/"+filename+".json","utf8"));
    for(const [heading,reference] of Object.entries(reviews)){
      assert.ok(entries.some(e=>e.heading===heading),"Unknown entry in "+filename+": "+heading);
      assert.ok(reference&&["label","locator","url"].every(k=>typeof reference[k]==="string"&&reference[k].trim()),
        "Missing source, edition or locator for "+heading);
      const url=new URL(reference.url);
      assert.ok(url.protocol==="https:"&&!url.username&&!url.password,"Invalid source link for "+heading);
      approved.add(heading);
    }
  }
  assert.ok(approved.size,"No dates reviewed");
  const published=entries.filter(e=>approved.has(e.heading));
  const ids=new Set(published.map(e=>e.id));
  selected=published.map(e=>({...e,variants:e.variants.filter(id=>ids.has(id))}));
}else await mkdir("outputs",{recursive:true});
const destination=(release?"apps/web/lib":"outputs")+"/observances-data.json";
await writeFile(destination,JSON.stringify({months,periods,entries:selected},null,2)+"\n");
console.log(destination,selected.length+" entries,",selected.reduce((n,e)=>n+e.dates.length,0)+" occurrences.");
