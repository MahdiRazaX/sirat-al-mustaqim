const paths={
  home:"M3 10 12 3l9 7v11h-6v-7H9v7H3z",
  book:"M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15",
  scale:"M12 2v19M7 21h10M3 7l18-2M5 7l-4 9h8L5 7M19 5l-4 9h8l-4-9M1 16q4 5 8 0M15 14q4 5 8 0",
  books:"M3 4h4v17H3zM7 7h5v14H7zM13 5l4-1 5 16-4 1zM3 8h4M7 17h5",
  saved:"M5 4q0-1 1-1h12q1 0 1 1v17l-7-5-7 5z",
  search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",
  arrow:"M3 12h18m-7-7 7 7-7 7",
  settings:"M3 7h4m4 0h10M7 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M3 17h10m4 0h4M13 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0",
  timeline:"M4 4v16M1 7h6M1 16h6M10 5h11v4H10zM10 14h8v4h-8z",
  share:"M12 15V3m-5 5 5-5 5 5M5 11H3v10h18V11h-2",
  close:"M5 5l14 14M5 19 19 5",
  menu:"M3 6h18M3 12h18M3 18h18",
};
export function Icon({name}:{name:keyof typeof paths}){
  return <svg className="ui-icon" aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={paths[name]}/></svg>;
}
