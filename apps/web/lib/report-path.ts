// Distinct locators stay distinct. These are the reader's documented aliases.
const aliases = new Map([
  ["abudawud/38/6","abudawud:4284"],
  ["muslim/44/50","muslim:2404d"], ["muslim/32/61","muslim:1759a"],
  ["bukhari/93/82","bukhari:7222"], ["bukhari/64/423","bukhari:4400"], ["malik/46/3","malik:46-3"]
]);
const selections = new Map([
  ["https://sunnah.com/malik/22#:~:text=Book%2022%2C%20Hadith%201024","malik-22-12"],
  ["https://library.misbah-inc.com/istibsar/1/64/","istibsar-1-64"],
  ["https://library.misbah-inc.com/bihar/43/261/","bihar-43-261"],
  ["https://books.rafed.net/view/280/page/418","wasail-1-418"]
]);
export function reportKey(url:string){
  if (selections.has(url)) return selections.get(url);
  const shia=/^https:\/\/thaqalayn\.com\/hadith\/(\d+\/\d+\/\d+\/\d+)\/?$/.exec(url);
  if(shia)return "thaqalayn-"+shia[1].replaceAll("/","-");
  const sunni=/^https:\/\/sunnah\.com\/([^?#]+)$/.exec(url);
  if(!sunni)return;
  const ref=aliases.get(sunni[1])??sunni[1];
  if(/^[a-z]+:\d+[a-z]?(?:-\d+)?$/.test(ref))return ref.replace(":","-");
}
export const reportPath=(id:string)=>"/turath/reports/"+id+"/";
