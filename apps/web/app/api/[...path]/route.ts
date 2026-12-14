import { handleReadingRequest } from "../../../lib/editorial-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type RouteContext = { params: Promise<{ path: string[] }> };

async function handle(request: Request, context: RouteContext) {
  const { path } = await context.params;
  return handleReadingRequest(request, path);
}
export const GET = handle;
export const POST = handle;
