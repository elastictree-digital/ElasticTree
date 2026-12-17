import { randomBytes } from "crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import path from "path";
import { Redis } from "@upstash/redis";
import { getUserByEmail, hashToken, markEmailVerified } from "@/lib/auth/users";
import { rateLimit } from "@/lib/rate-limit";

/**
 * Email confirmation for password accounts.
 *
 * Studios trust the email that the sign-in bridge hands them, and any
 * @elastictree.com address gets staff entitlements. So an address typed into
 * the register form only counts once its owner opens the link we mail to it.
 */

const TTL_SECONDS = 24 * 60 * 60;

type Row = { email: string; expiresAt: number };

function redis(): Redis | null {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return null;
  return new Redis({ url, token });
}

function isServerlessRuntime(): boolean {
  return Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
}

function filePath() {
  return path.join(process.cwd(), ".data", "verify-tokens.json");
}

function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://www.elastictree.com").replace(/\/$/, "");
}

async function createVerifyToken(email: string): Promise<string | null> {
  const token = randomBytes(32).toString("hex");
  const tokenHash = hashToken(token);
  const row: Row = { email, expiresAt: Date.now() + TTL_SECONDS * 1000 };
  const r = redis();
  if (r) {
    await r.set(`et:verify:${tokenHash}`, row, { ex: TTL_SECONDS });
    return token;
  }
  if (isServerlessRuntime()) {
    console.error("[ET Auth] Email confirmation requires Upstash Redis on Vercel");
    return null;
  }
  const p = filePath();
  mkdirSync(path.dirname(p), { recursive: true });
  let map: Record<string, Row> = {};
  try {
    if (existsSync(p)) map = JSON.parse(readFileSync(p, "utf8"));
  } catch {
    map = {};
  }
  map[tokenHash] = row;
  writeFileSync(p, JSON.stringify(map), "utf8");
  return token;
}

/** Marks the address confirmed. Returns the email, or null for a bad or old link. */
export async function consumeVerifyToken(token: string): Promise<string | null> {
  const tokenHash = hashToken(token);
  let row: Row | null = null;
  const r = redis();
  if (r) {
    row = (await r.get<Row>(`et:verify:${tokenHash}`)) ?? null;
    if (row) await r.del(`et:verify:${tokenHash}`);
  } else if (!isServerlessRuntime()) {
    const p = filePath();
    if (existsSync(p)) {
      const map = JSON.parse(readFileSync(p, "utf8")) as Record<string, Row>;
      row = map[tokenHash] ?? null;
      if (row) {
        delete map[tokenHash];
        writeFileSync(p, JSON.stringify(map), "utf8");
      }
    }
  }
  if (!row || row.expiresAt < Date.now()) return null;
  const ok = await markEmailVerified(row.email);
  return ok ? row.email : null;
}

/**
 * Mails a confirmation link. Rate-limited per address so the bridge can call
 * it on every unconfirmed visit without flooding the inbox.
 */
export async function sendVerifyEmail(email: string): Promise<{ sent: boolean; devUrl?: string }> {
  const normalized = email.trim().toLowerCase();
  const user = await getUserByEmail(normalized);
  if (!user || user.emailVerifiedAt) return { sent: false };

  const limited = await rateLimit(`auth-verify-mail:${normalized}`, {
    limit: 3,
    windowMs: 60 * 60_000,
  });
  if (!limited.success) return { sent: false };

  const token = await createVerifyToken(normalized);
  if (!token) return { sent: false };
  const url = `${siteUrl()}/api/auth/verify-email?token=${token}`;

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.info("[ET Auth] Email confirmation (no RESEND_API_KEY):", url);
    // Never hand the link back in production: that would skip the inbox check.
    if (process.env.NODE_ENV === "production" || process.env.VERCEL === "1") {
      return { sent: false };
    }
    return { sent: false, devUrl: url };
  }

  const from = process.env.CONTACT_FROM_EMAIL?.trim() || "Elastic Tree <onboarding@resend.dev>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [normalized],
      subject: "Confirm your Elastic Tree email",
      html: `<p>Confirm this email address to open Elastic Tree studios:</p><p><a href="${url}">${url}</a></p><p>This link expires in 24 hours. If you didn't create an Elastic Tree account, you can ignore this email.</p>`,
    }),
  });
  return { sent: res.ok };
}

/**
 * True when the signed-in person has proved they own their email:
 * any OAuth sign-in, or a password account whose address was confirmed.
 */
export async function sessionEmailVerified(
  email: string,
  provider: string | null | undefined,
): Promise<boolean> {
  if (provider && provider !== "credentials") return true;
  return isEmailVerifiedSafe(email);
}

async function isEmailVerifiedSafe(email: string): Promise<boolean> {
  try {
    const user = await getUserByEmail(email);
    return Boolean(user?.emailVerifiedAt);
  } catch {
    return false;
  }
}
