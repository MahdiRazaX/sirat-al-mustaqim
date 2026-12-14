// Server-side authentication configuration. Never import this module into client components.
import { betterAuth, type BetterAuthOptions } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { Pool } from "pg";

const AUTH_SCHEMA = /^[a-z_][a-z0-9_]{0,62}$/;
let instance: ReturnType<typeof betterAuth> | null = null;
let database: Pool | null = null;

function configuration() {
  const connectionString = process.env.AUTH_DATABASE_URL;
  const secret = process.env.BETTER_AUTH_SECRET;
  const baseURL = process.env.BETTER_AUTH_URL;
  const schema = process.env.AUTH_DATABASE_SCHEMA || "sirat_auth";
  if (!connectionString || !secret || secret.length < 32 || !baseURL || !AUTH_SCHEMA.test(schema)) return null;
  try {
    const origin = new URL(baseURL);
    const connection = new URL(connectionString);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname);
    if (origin.username || origin.password || origin.search || origin.hash || origin.pathname !== "/") return null;
    if (origin.protocol !== "https:" && !(local && origin.protocol === "http:")) return null;
    if (!["postgres:", "postgresql:"].includes(connection.protocol)) return null;
    return { connectionString, secret, baseURL: origin.origin, schema };
  } catch {
    return null;
  }
}

function smtpConfiguration() {
  const host = process.env.SMTP_HOST?.trim();
  const from = process.env.SMTP_FROM?.trim();
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  const secureSetting = process.env.SMTP_SECURE;
  if (!host || !from || /[\r\n]/.test(from) || !Number.isInteger(port) || port < 1 || port > 65535) return null;
  if (Boolean(user) !== Boolean(pass) || (secureSetting && !["true", "false"].includes(secureSetting))) return null;
  const loopback = ["localhost", "127.0.0.1", "::1", "[::1]"].includes(host.toLowerCase());
  return { host, from, port, user, pass, loopback, secure: secureSetting ? secureSetting === "true" : port === 465 };
}

/** Safe public capabilities, with no environment values or connection details. */
export function getAuthStatus() {
  return { configured: configuration() !== null, registrationEnabled: smtpConfiguration() !== null && configuration() !== null };
}

/** Lazily created; absent/invalid configuration never becomes a fake session. */
export function getAuth() {
  if (instance) return instance;
  const config = configuration();
  if (!config) return null;
  const smtp = smtpConfiguration();
  database = new Pool({
    connectionString: config.connectionString,
    options: `-c search_path=${config.schema},pg_catalog`,
    max: 5,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  });
  database.on("error", () => { console.error("Authentication database connection unavailable."); });
  const options: BetterAuthOptions = {
    appName: "Ṣirāṭ al-Mustaqīm",
    baseURL: config.baseURL,
    basePath: "/api/auth",
    secret: config.secret,
    database,
    trustedOrigins: [config.baseURL],
    emailAndPassword: {
      enabled: true,
      disableSignUp: !smtp,
      requireEmailVerification: true,
      autoSignIn: false,
      minPasswordLength: 12,
      maxPasswordLength: 128,
    },
    emailVerification: {
      sendOnSignUp: Boolean(smtp),
      sendOnSignIn: Boolean(smtp),
      autoSignInAfterVerification: false,
      expiresIn: 3600,
      ...(smtp ? { sendVerificationEmail: async ({ user, url }: { user: { email: string }; url: string }) => {
        // Token-bearing links are sent only to the intended mailbox, never logged.
        if (new URL(url).origin !== config.baseURL) throw new Error("Verification origin mismatch.");
        const { default: nodemailer } = await import("nodemailer");
        const transport = nodemailer.createTransport({
          host: smtp.host,
          port: smtp.port,
          secure: smtp.secure,
          // Plain SMTP is allowed only for an exact loopback mail-capture host.
          ignoreTLS: smtp.loopback && !smtp.secure,
          requireTLS: !smtp.loopback && !smtp.secure,
          ...(smtp.user && smtp.pass ? { auth: { user: smtp.user, pass: smtp.pass } } : {}),
          connectionTimeout: 10_000,
          greetingTimeout: 10_000,
          socketTimeout: 20_000,
          tls: { rejectUnauthorized: true },
        });
        await transport.sendMail({
          from: smtp.from,
          to: user.email,
          subject: "Verify your Ṣirāṭ al-Mustaqīm account",
          text: `Verify your email address by opening this link:\n\n${url}\n\nThis link expires in one hour. If you did not request an account, you can ignore this message.`,
        });
      } } : {}),
    },
    session: {
      expiresIn: 60 * 60 * 24 * 7,
      updateAge: 60 * 60 * 24,
      cookieCache: { enabled: false },
    },
    rateLimit: {
      enabled: true,
      storage: "database",
      window: 60,
      max: 60,
      customRules: {
        "/sign-in/email": { window: 60, max: 5 },
        "/sign-up/email": { window: 60, max: 3 },
        "/send-verification-email": { window: 60, max: 3 },
      },
    },
    advanced: {
      useSecureCookies: config.baseURL.startsWith("https:"),
      defaultCookieAttributes: { httpOnly: true, sameSite: "lax" },
    },
    logger: { disabled: true },
    plugins: [nextCookies()],
  };
  instance = betterAuth(options);
  return instance;
}

/** Migration tooling owns shutdown; request handlers must not close shared pools. */
export async function closeAuthDatabase() {
  const pool = database;
  instance = null;
  database = null;
  if (pool) await pool.end();
}
