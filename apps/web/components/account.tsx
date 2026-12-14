"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { authClient } from "../lib/auth-client";

type ServiceState = { state: "loading" | "unavailable" } | { state: "ready"; registrationEnabled: boolean };

function readableError(error: { status?: number; code?: string; message?: string } | null | undefined) {
  if (!error) return "The request could not be completed. Please try again.";
  if (error.status === 503 || error.code === "AUTH_SERVICE_UNAVAILABLE") return "The account service is unavailable. Your sign-in was not completed. Please try again later.";
  if (error.status === 429) return "Too many attempts. Please wait a minute before trying again.";
  if (error.code === "EMAIL_NOT_VERIFIED") return "Verify your email address before signing in. Check your inbox for the verification link.";
  if (error.code === "INVALID_EMAIL_OR_PASSWORD" || error.code === "INVALID_PASSWORD") return "The email address or password is incorrect.";
  return error.message || "The request could not be completed. Please try again.";
}

export function AccountPage() {
  const [service, setService] = useState<ServiceState>({ state: "loading" });
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/auth/service-status", { cache: "no-store", credentials: "same-origin", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("unavailable");
        const status: unknown = await response.json();
        if (typeof status !== "object" || !status || !("configured" in status) || status.configured !== true) throw new Error("unavailable");
        setService({ state: "ready", registrationEnabled: "registrationEnabled" in status && status.registrationEnabled === true });
      })
      .catch(() => { if (!controller.signal.aborted) setService({ state: "unavailable" }); });
    return () => controller.abort();
  }, [retry]);

  return <div className="page-container">
    <div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Account</span></div>
    <div className="page-heading"><p className="eyebrow">The institution</p><h1>Your account</h1><p className="page-lead">Sign in to identify your contributions and return to your private work.</p></div>
    {service.state === "loading" ? <p role="status">Checking the account service…</p> : null}
    {service.state === "unavailable" ? <section className="empty-state" aria-labelledby="auth-setup-title"><h2 id="auth-setup-title">Account service setup required</h2><p>Accounts are not available in this environment yet, or the account service is temporarily unavailable. No account or session has been created.</p><p>You can continue exploring the public collection while setup is completed.</p><button className="button outline" onClick={() => { setService({ state: "loading" }); setRetry((value) => value + 1); }}>Check again</button></section> : null}
    {service.state === "ready" ? <AccountForms registrationEnabled={service.registrationEnabled}/> : null}
    <p className="notice">An account identifies you as a reader or contributor. Editorial review and publication permissions are granted separately.</p>
  </div>;
}

function AccountForms({ registrationEnabled }: { registrationEnabled: boolean }) {
  const { data: session, isPending, error: sessionError, refetch } = authClient.useSession();
  const [mode, setMode] = useState<"sign-in" | "sign-up">("sign-in");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const email = String(fields.get("email") || "").trim();
    const password = String(fields.get("password") || "");
    const name = String(fields.get("name") || "").trim();
    setBusy(true); setError(""); setMessage("");
    try {
      const result = mode === "sign-up"
        ? await authClient.signUp.email({ email, password, name, callbackURL: "/account" })
        : await authClient.signIn.email({ email, password, rememberMe: false });
      if (result.error) { setError(readableError(result.error)); return; }
      form.reset();
      if (mode === "sign-up") {
        setMessage("If this address can register, a verification message will be sent. Open the link in that message, then return here to sign in. Registration does not create a signed-in session.");
      } else {
        await refetch();
      }
    } catch {
      setError("The account service could not be reached. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setBusy(true); setError(""); setMessage("");
    try {
      const result = await authClient.signOut();
      if (result.error) setError(readableError(result.error));
      else { await refetch(); setMessage("You are signed out."); }
    } catch { setError("Sign-out could not be confirmed. Please try again."); }
    finally { setBusy(false); }
  }

  if (isPending) return <p role="status">Checking your session…</p>;
  if (sessionError) return <div className="notice" role="alert"><p>{readableError(sessionError)}</p><button className="button outline" onClick={() => void refetch()}>Retry session check</button></div>;
  if (session?.user) return <section className="panel" aria-labelledby="signed-in-title">
    <h2 id="signed-in-title">Signed in as {session.user.name}</h2>
    <dl className="definition-list"><dt>Email address</dt><dd>{session.user.email}</dd><dt>Email verification</dt><dd>{session.user.emailVerified ? "Verified" : "Not verified"}</dd><dt>Account access</dt><dd>Reader and contributor. Review permissions are assigned separately.</dd></dl>
    {error ? <p role="alert">{error}</p> : null}
    <div className="form-actions"><Link className="button outline" href="/studio">Open the studio</Link><button className="button" disabled={busy} onClick={() => void signOut()}>{busy ? "Signing out…" : "Sign out"}</button></div>
  </section>;

  return <section className="panel" style={{ maxWidth: "42rem", marginBottom: "40px" }} aria-labelledby="account-form-title">
    <div className="segmented-control" aria-label="Account action"><button type="button" aria-pressed={mode === "sign-in"} onClick={() => { setMode("sign-in"); setError(""); setMessage(""); }} disabled={busy}>Sign in</button><button type="button" aria-pressed={mode === "sign-up"} onClick={() => { setMode("sign-up"); setError(""); setMessage(""); }} disabled={busy || !registrationEnabled}>Create account</button></div>
    <h2 id="account-form-title">{mode === "sign-up" ? "Create your account" : "Welcome back"}</h2>
    {!registrationEnabled ? <p className="notice">New registrations are unavailable until verification email delivery is configured. Existing verified accounts can sign in.</p> : null}
    <form onSubmit={(event) => void submit(event)} aria-busy={busy}>
      {mode === "sign-up" ? <div className="form-field"><label htmlFor="account-name">Name</label><input id="account-name" name="name" autoComplete="name" required maxLength={100} disabled={busy}/></div> : null}
      <div className="form-field"><label htmlFor="account-email">Email address</label><input id="account-email" name="email" type="email" autoComplete="email" required maxLength={254} disabled={busy}/></div>
      <div className="form-field"><label htmlFor="account-password">Password</label><input id="account-password" name="password" type="password" autoComplete={mode === "sign-up" ? "new-password" : "current-password"} minLength={mode === "sign-up" ? 12 : undefined} maxLength={128} required disabled={busy} aria-describedby={mode === "sign-up" ? "password-hint" : undefined}/>{mode === "sign-up" ? <small id="password-hint">Use at least 12 characters. Email verification is required before sign-in.</small> : null}</div>
      {error ? <p className="notice" role="alert">{error}</p> : null}
      {message ? <p className="notice" role="status">{message}</p> : null}
      <div className="form-actions"><button className="button" type="submit" disabled={busy || (mode === "sign-up" && !registrationEnabled)}>{busy ? "Please wait…" : mode === "sign-up" ? "Create account" : "Sign in"}</button></div>
    </form>
  </section>;
}

export default AccountPage;
