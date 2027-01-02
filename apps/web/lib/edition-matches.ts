import matches from "./kamil-edition.json";
import readings from "./passage-readings.json";

export type Match={edition:string;url:string;locator:string;note:string;checked?:string;furtherPages?:{label:string;url:string}[]};
export const alternate:Record<string,Match>=matches;
export const imprint="https://najafdesertlibrary.com/book/كامل-الزيارات/v/1/p/2";
// Exact report locators only; neither a chapter number nor a neighbouring report is a match.
export function kamilPointerFromUrl(url:string){
 return /^https:\/\/thaqalayn\.com\/(?:ar\/)?hadith\/(24\/\d+\/\d+\/\d+)\/?$/.exec(url)?.[1];
}
export function kamilMatchFromUrl(url:string){
 const pointer=kamilPointerFromUrl(url);
 return pointer&&alternate[pointer]?{pointer,match:alternate[pointer]}:undefined;
}
export const kamilEdition=(locator:string):Match|undefined=>alternate[locator.split(" · ")[0]];
export type PassageReading={
 title:string;reading:string;challenge:string;reviewedOn?:string;
 sources:{name:string;locator:string;url:string}[];
};
export const closeReadings:Record<"karbala"|"guides",Record<string,PassageReading>>=readings;
