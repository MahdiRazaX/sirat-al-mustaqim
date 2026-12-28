import { topics } from "./topics";
import { studies } from "./theme-studies";

export const communityStudies=[
  ...topics.map(({id,name,verse})=>({id,name,verse,href:"/mizan/"+id+"/"})),
  ...studies.map(s=>({id:"reading-"+s.id,name:s.title,verse:s.verses[0],href:"/explore/"+s.id+"/"})),
];
export type Role="contributor"|"editor"|"historian"|"publisher";
export type Receipt={id:string;study:string;status:string;created:string;reason:string|null};
export type Identity={enabled:boolean;signedIn:boolean;role:Role|null;receipts:Receipt[]};
export type Submission={
  study:string;kind:"source"|"story";claim:string;objection:string;title:string;author:string;edition:string;
  locator:string;url:string;excerpt:string;consent:true;attachment:{type:string;data:string}|null;requestId:string;
};
export const researchLabels={
  source:"New source",study:"Study proposal",conflict:"Conflicting reports",history:"Historical account",correction:"Suggested correction"
} as const;
export type Research={category:keyof typeof researchLabels;model:string};
export type PublishedNote=Pick<Submission,"kind"|"study"|"claim"|"objection"|"title"|"author"|"edition"|"locator"|"url"> &
  {research?:Research;id:string;published:string;withdrawn:boolean;reason:string|null};
export type Finding={
  version?:2;
  historian?:{verdict:"supported"|"uncertain"|"conflict";summary:string;concerns:string[]};
  model:string;verdict:"supported"|"uncertain"|"conflict";summary:string;
  checks:string[];concerns:string[];evidence:string[];
};
export type Action="approve"|"reject"|"revise"|"publish"|"withdraw"|"retry";
export type ReviewItem=Omit<Submission,"attachment"|"requestId"|"consent"> & Receipt & {
  research?:Research;digest:string;attachment:{type:string;size:number}|null;ai:Finding|null;aiState:"waiting"|"failed"|"complete";
  actions:Action[];history:{role:Role;action:Action;reason:string;created:string}[];
};
