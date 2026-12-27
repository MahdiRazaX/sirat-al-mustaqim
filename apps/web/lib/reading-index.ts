// Server-only edition. This module is never imported by a client component.
import "server-only";
import {released} from "./public-reader";
import {buildTextIndex,type TextVerse,type TextIndex} from "./text-study";
import snapshot from "./edition.json";
const data=snapshot as unknown as {verses:TextVerse[];source:{title:string;sourceUrl:string;copyrightNotice:string;licenseUrl:string;attribution:string};english:{sourceUrl:string;credit:string;licenseUrl:string;license:string}};
let index:TextIndex|undefined;
export function getReadings(){
 if(!released)return null;
 index??=buildTextIndex(data.verses);
 return {index,source:data.source,english:data.english};
}
