import type { Citation } from "../lib/historical-accounts";

export function HistoricalLinks({items}:{items:Citation[]}){
  return <ul className="historical-links">{items.map(item=>
    <li key={item.url}><a href={item.url}>{item.label}</a></li>
  )}</ul>;
}
