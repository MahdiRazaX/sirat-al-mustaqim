import type {NextRequest} from "next/server";
import {communityRequest} from "../../../../lib/community-server";
export const dynamic="force-dynamic";
export const runtime="nodejs";
export const maxDuration=55;
async function handle(req:NextRequest,ctx:{params:Promise<{action:string}>}){
 return communityRequest(req,(await ctx.params).action);
}
export {handle as GET,handle as POST};
