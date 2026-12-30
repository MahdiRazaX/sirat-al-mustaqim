import Link from "next/link";
import {chapters} from "../lib/chapters";

export type Section = "quran" | "mizan" | "turath" | "research" | "home";
export type Subject = {area:string; items:{id:string; name:string}[]};
type Here = ReturnType<typeof locationFor>;
type Entry = readonly [label:string, href:string];

const destinations = [
  ["home","Home","/","M3 11 12 3l9 8M5 10v11h5v-7h4v7h5V10"],
  ["quran","Quran","/quran/","M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14"],
  ["mizan","Mizan","/mizan/","M12 2v19M7 21h10M3 6l9-2 9 2M5 6l-4 9h8L5 6M2 15q3 5 6 0M19 6l-4 9h8l-4-9m-3 9q3 5 6 0"],
  ["turath","Turath","/turath/","M3 4h4v16H3ZM10 4h3v16h-3ZM15 5l3-1 4 15-3 1Z"],
  ["research","Research","/research/","M10 3a7 7 0 1 0 0 14a7 7 0 0 0 0-14ZM15 15l6 6M7 10h6M10 7v6"]
] as const;
const sections = new Map<string,Section>([
  ["book","quran"],["calendar","turath"],["prophets","quran"],["quran","quran"],["search","quran"],["dalalah","quran"],["explore","research"],
  ["mizan","mizan"],["turath","turath"],["people","turath"],["timeline","turath"],
  ["research","research"],["scholarship","research"],["methodology","research"]
]);
const names:Record<string,string>={
  book:"Illustrated book",calendar:"Islamic calendar",husayn:"Imam Ḥusayn",prophets:"Lives of the Prophets",
  quran:"Quran",mizan:"Mizan",turath:"Turath",research:"Research",explore:"Research index",
  dalalah:"Word studies",timeline:"Timeline",people:"Biographies",dossiers:"Evidence dossiers",
  search:"Verse search",scholarship:"Independent review",witnesses:"Report comparisons",
  reports:"Hadith reports",library:"Report index",review:"Review",verdicts:"Original debates",
  imams:"The Twelve Imams",mubahilah:"Mubāhalah",ziyarat:"Ziyarat",duas:"Duas",licenses:"Licenses and sources"
};
function title(key:string) {
  return Object.hasOwn(names,key)?names[key]:key.charAt(0).toUpperCase()+key.slice(1).replaceAll("-"," ");
}

export function locationFor(path:string,subjects:Subject[]){
  const [root="",part="",detail=""]=path.split("/").filter(Boolean);
  const active=sections.get(root)??(root?undefined:"home");
  const chapter=root==="quran"?chapters.find(c=>String(c.number)===part):undefined;
  const id=root==="mizan"?part:root==="turath"&&part==="dossiers"?detail:"";
  const group=id?subjects.find(s=>s.items.some(t=>t.id===id)):undefined;
  const study=group?.items.find(t=>t.id===id);
  const crumbs:Entry[]=[["Home","/"]];
  if(root && active && root!==active)crumbs.push([title(active),"/"+active+"/"]);
  if(root)crumbs.push([root==="book"&&part?"Book":title(root),root==="people"?"/timeline/":"/"+root+"/"]);
  if(group&&root==="mizan")crumbs.push([group.area,"/mizan/?subject="+encodeURIComponent(group.area)]);
  if(root==="turath"&&part==="reading")crumbs.push(["Readings","/turath/readings/"]);
  else if(root==="book"&&part)crumbs.push([part==="stories"?"Quran story index":part==="imams"?"The Twelve Imams":part==="prophets"?"The Prophets and Imam Ḥusayn":"Chapter","/book/"+part+"/"]);
  else if(part)crumbs.push([chapter?.name??(root==="mizan"&&study?study.name:title(part)),"/"+root+"/"+part+"/"]);
  if(detail)crumbs.push([chapter?part+":"+detail:study?.name??title(detail),path+"/"]);
  return {active,root,chapter,study,group,crumbs,path};
}

export function Breadcrumbs({here}:{here:Here}){
  return <nav className="collection-crumbs" aria-label="Breadcrumb">
    {here.crumbs.map(([name,url],i)=>i===here.crumbs.length-1
      ? <span key={url} aria-current="page">{name}</span>
      : <Link key={url} prefetch={false} href={url}>{name}</Link>)}
  </nav>;
}

function directory(here:Here,href:string){
  return (here.root==="mizan" || here.root==="turath") && href===here.path+"/" && href==="/"+here.root+"/";
}

export function Primary({here,phone=false}:{here:Here;phone?:boolean}){
  return <nav className={phone?"phone-links":"collection-primary"} aria-label={phone?"Quick access":"Main sections"}>
    {destinations.map(([key,label,href,icon])=>
      <Link key={key} href={directory(here,href)?"#directory":href} prefetch={false} aria-current={here.active===key?"location":undefined}>
        <svg width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true"><path d={icon}/></svg>
        {label}
      </Link>)}
  </nav>;
}

const collections:Record<Section,readonly [string,readonly Entry[]]>={
  home:["Explore",[
    ["Quran stories","/quran/stories/"],
    ["Illustrated book","/book/"],["Islamic calendar","/calendar/"],["Lives of the Prophets","/prophets/"],["The Prophet & household","/timeline/household/"],
    ["Word studies","/dalalah/"],["Hadith search","/turath/hadith/"],["Illustrated stories","/turath/stories/"],
    ["Timeline & people","/timeline/"],["Guided readings","/research/"]
  ]],
  quran:["Read and study",[
    ["Illustrated book","/book/"],["Islamic calendar","/calendar/"],["Lives of the Prophets","/prophets/"],["The Prophet & household","/timeline/household/"],
    ["All surahs","/quran/"],["Tafsir index","/quran/tafsir/"],["Quran stories","/quran/stories/"],["Word studies","/dalalah/"],["Verse & phrase index","/explore/"],["Advanced search","/search/"]
  ]],
  mizan:["Study by subject",[
    ["All studies","/mizan/"],["Cumulative review","/mizan/review/"]
  ]],
  turath:["Collections",[
    ["Illustrated book","/book/"],["Islamic calendar","/calendar/"],["Lives of the Prophets","/prophets/"],["The Prophet & household","/timeline/household/"],
    ["Hadith search","/turath/hadith/"],["Reports & chains","/turath/reports/"],["Evidence dossiers","/turath/dossiers/"],
    ["Books","/turath/books/"],["History & people","/timeline/"],["Illustrated stories","/turath/stories/"],
    ["Duas","/turath/duas/"],["Ziyarat","/turath/ziyarat/"]
  ]],
  research:["Research tools",[
    ["Illustrated book","/book/"],["Islamic calendar","/calendar/"],["Lives of the Prophets","/prophets/"],["The Prophet & household","/timeline/household/"],
    ["Guided readings","/research/"],["Research index","/explore/"],["Compare evidence","/research/?view=compare"],
    ["Explore history","/research/?view=explore"],["Word studies","/dalalah/"],["Independent review","/scholarship/"]
  ]]
};

export function LocalLinks({here,subjects,close}:{here:Here;subjects:Subject[];close?:()=>void}){
  const [title,links]=collections[here.active??"home"];
  const entries=(rows:readonly Entry[])=>rows.map(([label,href])=>
    <Link key={href} href={directory(here,href)?"#directory":href} prefetch={false} onClick={close}
      aria-current={here.path+"/"===href&&here.root!=="research"?"page":undefined}>{label}</Link>);
  return <div className="collection-context" key={here.active}>
    <p>{title}</p>
    {here.active==="quran"&&<details>
      <summary>Jump to surah <span>{chapters.length}</span></summary>
      {entries(chapters.map(c=>[c.number+" · "+c.name,"/quran/"+c.number+"/"]))}
    </details>}
    {here.active==="mizan"&&<div className="collection-subjects">
      {subjects.map(({area,items})=><details key={area} name={close?"menu-category":"rail-category"}>
        <summary className={here.group?.area===area?"current-subject":undefined}>{area}<span>{items.length}</span></summary>
        {entries(items.map(t=>[t.name,"/mizan/"+t.id+"/"]))}
      </details>)}
    </div>}
    {entries(links)}
  </div>;
}

export function CollectionRail({here,subjects}:{here:Here;subjects:Subject[]}){
  return <aside className="collection-rail" aria-label="Encyclopedia">
    <div className="collection-inner">
      <Link className="collection-brand" href="/">Ṣirāṭ al-Mustaqīm<span lang="ar" dir="rtl">الصراط المستقيم</span></Link>
      <Primary here={here}/>
      <LocalLinks here={here} subjects={subjects}/>
      <nav aria-label="Reading tools" className="collection-tools">
        <Link prefetch={false} href="/research/?view=path"><svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.5" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>My path</Link>
        <Link prefetch={false} href={here.study?"/contribute/?study="+here.study.id:"/contribute/"}>Contribute a source</Link>
      </nav>
    </div>
  </aside>;
}

