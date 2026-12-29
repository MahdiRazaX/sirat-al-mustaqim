import Link from "next/link";
import "./eras.css";
const routes=[
 ["prophets","Prophets","/timeline/prophets/"],["history","Early Islam","/timeline/"],
 ["imams","Twelve Imams","/timeline/imams/"],["household","Household","/timeline/household/"],["calendar","Calendar","/calendar/"]
];
export function EraNavigation({current}:{current:string}){
 return <nav className="eras" aria-label="Explore the timeline">{routes.map(([id,label,href])=>
  <Link key={id} href={href} aria-current={current===id?"page":undefined}>{label}</Link>)}</nav>;
}
