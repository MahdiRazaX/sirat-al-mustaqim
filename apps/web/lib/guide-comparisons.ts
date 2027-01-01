import {closeReadings} from "./edition-matches";
import {researchGuides,guidePath} from "./turath-paths";

export const guideComparisonsByVerse=new Map<string,{href:string;label:string}[]>();
for(const guide of researchGuides){
 if(!closeReadings.guides[guide.id])continue;
 for(const verse of new Set(guide.verses)){
  const entries=guideComparisonsByVerse.get(verse)??[];
  entries.push({href:guidePath(guide),label:guide.title+" · passage comparison"});
  guideComparisonsByVerse.set(verse,entries);
 }
}
