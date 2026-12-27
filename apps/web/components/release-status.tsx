import {connection} from "next/server";
import {publicResearch,released} from "../lib/public-reader";
import {publishedStudies,totals} from "../lib/study-projection";
import {CollectionCount} from "./collection-count";
export async function ReleaseStatus(){
  if(!released)return null;
  await connection();
  const data=await publicResearch();
  if(!data.feedAvailable)return <p role="status">Current verdict counts are unavailable.</p>;
  return <CollectionCount count={totals(publishedStudies(data))}/>;
}
