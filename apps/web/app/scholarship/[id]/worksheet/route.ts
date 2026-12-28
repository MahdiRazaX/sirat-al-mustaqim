import {currentBrief,worksheet} from "../../../../lib/scholarly-review";

export async function GET(request:Request,{params}:{params:Promise<{id:string}>}){
  const {id}=await params;
  const brief=await currentBrief(id);
  if(!brief)return new Response("Brief unavailable.",{status:404});
  const revisions=new URL(request.url).searchParams.getAll("rev");
  if(revisions.length!==1||revisions[0]!==brief.revision)
    return new Response("This revision is unavailable. Reopen the current brief before downloading.",{status:409});
  return new Response(worksheet(brief),{headers:{
    "Content-Type":"text/plain; charset=utf-8","Cache-Control":"private, no-store",
    "Content-Disposition":'attachment; filename="sirat-'+id+'-'+brief.revision.slice(0,12)+'.txt"'
  }});
}
