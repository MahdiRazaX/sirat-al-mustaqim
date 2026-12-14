import { test, expect, type APIRequestContext } from "@playwright/test";
import { randomBytes, randomUUID } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

// This test deliberately cannot target a deployment or an external mailbox.
// Start the dedicated local PostgreSQL/auth app and loopback mail capture first.
const ORIGIN = "http://127.0.0.1:3001";
const mailbox = path.resolve("data/private/mailbox");
test.use({ baseURL: ORIGIN });
test.describe.configure({ mode: "serial" });
test.skip(process.env.SIRAT_LIVE_E2E !== "1", "Opt in with SIRAT_LIVE_E2E=1 against the configured local app and captured verification mail.");

interface SavedSubmission {
  id: string;
  title: string;
  latest_revision_id: string;
  latest_content_hash: string;
  state: string;
}

function decodeQuotedPrintable(message: string): string {
  return message.replace(/=\r?\n/g, "").replace(/=([a-f0-9]{2})/gi, (_, hex: string) => String.fromCharCode(Number.parseInt(hex, 16)));
}

async function verifyCapturedEmail(api: APIRequestContext, email: string): Promise<void> {
  let verificationURL: string | null = null;
  await expect.poll(async () => {
    const names = await readdir(mailbox);
    for (const name of names.filter(item => item.endsWith(".eml"))) {
      const message = decodeQuotedPrintable(await readFile(path.join(mailbox, name), "utf8"));
      if (!message.includes(email)) continue;
      const match = message.match(/http:\/\/127\.0\.0\.1:3001\/api\/auth\/verify-email\/?\?[^\s<>"']+/);
      if (match) verificationURL = match[0];
    }
    return verificationURL !== null;
  }, { message: "Verification mail was captured locally", timeout: 20_000 }).toBe(true);

  if (!verificationURL || new URL(verificationURL).origin !== ORIGIN) throw new Error("A valid local verification link was not found.");
  // Do not log, snapshot, attach, or include token-bearing URLs in assertions.
  try {
    const response = await api.get(verificationURL, { failOnStatusCode: false });
    if (response.status() >= 400) throw new Error("verification failed");
  } catch {
    throw new Error("The captured verification link did not complete successfully.");
  }
}

async function createVerifiedAccount(api: APIRequestContext): Promise<void> {
  const email = `workspace-${randomUUID()}@example.test`;
  const password = `${randomBytes(24).toString("base64url")}-T9!`;
  const signup = await api.post(`${ORIGIN}/api/auth/sign-up/email/`, {
    headers: { Origin: ORIGIN },
    data: { name: "Local engineering fixture", email, password, callbackURL: "/account" },
  });
  expect(signup.status(), "Local account registration succeeds").toBe(200);
  const beforeVerification = await api.get(`${ORIGIN}/api/session/`);
  expect(beforeVerification.status()).toBe(200);
  expect((await beforeVerification.json()).user, "Registration does not sign in an unverified account").toBeNull();
  await verifyCapturedEmail(api, email);
  const login = await api.post(`${ORIGIN}/api/auth/sign-in/email/`, {
    headers: { Origin: ORIGIN },
    data: { email, password, rememberMe: false },
  });
  expect(login.status(), "Verified local account signs in").toBe(200);
  const session = await api.get(`${ORIGIN}/api/session/`);
  expect(session.status()).toBe(200);
  const state = await session.json();
  expect(state.configured).toBe(true);
  expect(state.user?.emailVerified).toBe(true);
  // Passwords and verification links remain in memory and never enter reports.
}

test("live workspace persists verified private notes and enforces account boundaries", async ({ page, browser }) => {
  test.setTimeout(120_000);
  const publicContext = await browser.newContext({ baseURL: ORIGIN });
  const secondContext = await browser.newContext({ baseURL: ORIGIN });
  try {
    const anonymous = await publicContext.request.get("/api/submissions/");
    expect(anonymous.status(), "Anonymous users cannot read private contributions").toBe(401);
    expect((await publicContext.request.get("/api/reviews/")).status()).toBe(401);

    await createVerifiedAccount(page.request);
    await page.goto("/account/");
    await expect(page.getByRole("heading", { name: "Signed in as Local engineering fixture" })).toBeVisible();
    await expect(page.getByText("Verified", { exact: true })).toBeVisible();

    const fixtureId = randomUUID();
    const title = `Synthetic engineering fixture — not historical evidence · ${fixtureId}`;
    const note = "Synthetic engineering fixture — not historical evidence. This local-only note tests persistence, exact revision binding, and private account boundaries. It asserts no historical or religious claim.";
    const sourceReference = "Fictional local engineering source; no historical edition or redistribution permission is asserted.";
    const sourceId = `local-engineering-${fixtureId}`;
    const editionId = `local-engineering-edition-${fixtureId}`;
    const locator = "Synthetic local test · section 1";
    await page.goto("/contribute/");
    await expect(page.getByRole("button", { name: "Save private contribution" })).toBeVisible();
    await page.getByLabel("Contribution title").fill(title);
    await page.getByLabel("Research note").fill(note);
    await page.getByLabel("Source reference").fill(sourceReference);
    await page.getByLabel("Source identifier").fill(sourceId);
    await page.getByRole("textbox", { name: "Edition identifier", exact: true }).fill(editionId);
    await page.getByLabel("Exact source locator").fill(locator);
    await page.getByRole("checkbox", { name: /I have permission to submit this material/ }).check();
    await page.getByRole("button", { name: "Save private contribution" }).click();
    await expect(page.getByRole("heading", { name: "Your contribution has a revision snapshot." })).toBeVisible();
    await expect(page.getByLabel("Saved revision hash")).toHaveText(/^[a-f0-9]{64}$/);

    const ownResponse = await page.request.get("/api/submissions/");
    expect(ownResponse.status()).toBe(200);
    expect(ownResponse.headers()["cache-control"]).toContain("no-store");
    const own = (await ownResponse.json()).submissions as SavedSubmission[];
    const saved = own.find(item => item.title === title);
    expect(Boolean(saved), "The browser-created note is persisted in the authenticated account").toBe(true);
    if (!saved) throw new Error("The saved local engineering note was not returned.");
    expect(saved.latest_revision_id).toMatch(/^[a-f0-9-]{36}$/);
    expect(saved.latest_content_hash).toMatch(/^[a-f0-9]{64}$/);
    expect(saved.state).toBe("draft");

    await page.getByRole("link", { name: "Open your editorial workspace" }).click();
    await page.waitForURL("**/studio/");
    await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
    await page.reload();
    await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
    await expect(page.getByLabel("Contribution revision hash")).toContainText(saved.latest_content_hash);
    await expect(page.getByRole("heading", { name: "No review task is assigned to you." })).toBeVisible();

    const changedHash = `${saved.latest_content_hash[0] === "0" ? "1" : "0"}${saved.latest_content_hash.slice(1)}`;
    const stale = await page.request.post(`/api/revisions/${saved.latest_revision_id}/submit/`, {
      headers: { Origin: ORIGIN }, data: { expectedHash: changedHash },
    });
    expect(stale.status(), "Stale revision hashes are rejected by the real database boundary").toBe(409);

    const body = { kind: "source_note", title, body: note, sourceReference, consentVersion: "contribution-v1" };
    for (const forgedField of [{ actor: { id: "forged-author" } }, { role: "publisher" }]) {
      const forged = await page.request.post("/api/submissions/", { headers: { Origin: ORIGIN }, data: { ...body, ...forgedField } });
      expect(forged.status(), "Caller-supplied identity and privilege fields are rejected").toBe(400);
    }
    const crossOrigin = await page.request.post("/api/submissions/", { headers: { Origin: "https://untrusted.example", "Sec-Fetch-Site": "cross-site" }, data: body });
    expect(crossOrigin.status(), "Cross-origin writes are rejected").toBe(403);

    await page.getByRole("button", { name: "Submit revision for review", exact: true }).click();
    await expect(page.getByText("The exact revision was submitted for review. No content has been published.", { exact: true })).toBeVisible();
    await page.reload();
    const savedCard = page.getByRole("article").filter({ has: page.getByRole("heading", { name: title, exact: true }) });
    await expect(savedCard.getByText("Submitted for review", { exact: true })).toBeVisible();
    const afterSubmit = await page.request.get("/api/submissions/");
    const submitted = ((await afterSubmit.json()).submissions as SavedSubmission[]).find(item => item.id === saved.id);
    expect(submitted?.state).toBe("submitted");
    expect(submitted?.latest_content_hash).toBe(saved.latest_content_hash);
    expect(submitted?.latest_revision_id).toBe(saved.latest_revision_id);

    await createVerifiedAccount(secondContext.request);
    const secondList = await secondContext.request.get("/api/submissions/");
    expect(secondList.status()).toBe(200);
    const secondRecords = (await secondList.json()).submissions as SavedSubmission[];
    expect(secondRecords.some(item => item.id === saved.id || item.title === title), "Another verified account cannot list the first account’s note").toBe(false);
    const forbiddenRevision = await secondContext.request.post(`/api/submissions/${saved.id}/revisions/`, {
      headers: { Origin: ORIGIN },
      data: { content: { title, body: note }, evidence: [{ sourceId, editionId, locator, rightsStatus: "pending" }], methodologyVersion: "unratified-v1" },
    });
    expect(forbiddenRevision.status(), "An unrelated account cannot create a revision for the private note").toBe(404);
    const forbiddenSubmit = await secondContext.request.post(`/api/revisions/${saved.latest_revision_id}/submit/`, { headers: { Origin: ORIGIN }, data: { expectedHash: saved.latest_content_hash } });
    expect(forbiddenSubmit.status(), "Private revision ownership is enforced").toBe(404);
    const publicRecords = await publicContext.request.get("/api/knowledge/");
    expect(publicRecords.status()).toBe(200);
    expect((await publicRecords.json()).records).toEqual([]);
    for (const api of [page.request, secondContext.request, publicContext.request]) {
      const publish = await api.post("/api/publish/", { headers: { Origin: ORIGIN }, data: { revisionId: saved.latest_revision_id, expectedHash: saved.latest_content_hash } });
      expect(publish.status(), "No tested identity can publish through the preview").toBe(403);
    }
    expect((await secondContext.request.get("/api/reviews/")).status()).toBe(200);
  } finally {
    await Promise.all([publicContext.close(), secondContext.close()]);
  }
});
