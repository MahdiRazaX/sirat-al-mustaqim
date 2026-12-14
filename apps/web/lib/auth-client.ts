"use client";

import { createAuthClient } from "better-auth/react";

// No external URL or browser-supplied role: cookies and requests remain same-origin.
export const authClient = createAuthClient({
  basePath: "/api/auth",
  fetchOptions: { baseURL: "/api/auth", credentials: "same-origin" },
});
