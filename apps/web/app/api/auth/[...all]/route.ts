import { toNextJsHandler } from "better-auth/next-js";
import { getAuth, getAuthStatus } from "../../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function unavailable() {
  return Response.json({
    code: "AUTH_SERVICE_UNAVAILABLE",
    message: "Account service setup is required or the service is temporarily unavailable. No session was created.",
  }, { status: 503, headers: { "Cache-Control": "no-store", "Retry-After": "60" } });
}

async function handle(request: Request) {
  try {
    const auth = getAuth();
    if (!auth) return unavailable();
    if (request.method === "GET" && new URL(request.url).pathname.replace(/\/$/, "").endsWith("/service-status")) {
      // Initialize the configured adapter and validate its schema before advertising readiness.
      await auth.api.getSession({ headers: request.headers });
      return Response.json(getAuthStatus(), { headers: { "Cache-Control": "no-store" } });
    }
    // Next's trailing-slash page policy must not change Better Auth endpoint names.
    const url = new URL(request.url);
    url.pathname = url.pathname.replace(/\/+$/, "");
    const normalized = new Request(url, request);
    const handlers = toNextJsHandler(auth);
    const response = request.method === "GET" ? await handlers.GET(normalized) : await handlers.POST(normalized);
    if (response.status >= 500) return unavailable();
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch {
    // Connection strings, SQL, addresses and verification tokens must not reach browser errors.
    return unavailable();
  }
}

export const GET = handle;
export const POST = handle;
