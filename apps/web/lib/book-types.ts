import type { ConnectionKind } from "./prophet-evidence";

export type BookChapter = {
 id:string;
 title:string;
 subtitle:string;
 verses:string[];
 lives:string[];
 people:string[];
 kind:ConnectionKind;
 scene:"river"|"night"|"road"|"well"|"mountain"|"garden"|"ark"|"shirt"|"desert"|"city"|"prayer"|"scroll";
 opening:string;
 connection:string;
 reflection:string;
 limit:string;
 comparisons?:[string,string][];
 sources:[string,string][];
 studies:string[];
 related?:string[];
};
