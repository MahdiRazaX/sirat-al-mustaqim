import { handleEditorialRequest } from "../../../lib/editorial-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type RouteContext = { params: Promise<{ path: string[] }> };

async function handle(request: Request, context: RouteContext) {
  const { path } = await context.params;
  return handleEditorialRequest(request, path);
}
export const GET = handle;
export const POST = handle;
