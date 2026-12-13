import { createHmac, timingSafeEqual } from "node:crypto";

const MIN_AGE_MS = 800;
const MAX_AGE_MS = 30 * 60_000;

export type ChallengePayload = {
  token: string;
  mode: "turnstile" | "math";
  prompt?: string;
};

type TokenBody = {
  t: number;
  n: string;
  h?: string;
};

function guardSecret(): string {
  return (
    process.env.FORM_GUARD_SECRET?.trim() ||
    process.env.AUTH_SECRET?.trim() ||
    process.env.RESEND_API_KEY?.trim() ||
    "et-form-guard-dev"
  );
}

function b64url(value: string | Buffer) {
  return Buffer.from(value).toString("base64url");
}

function sign(body: TokenBody): string {
  const json = JSON.stringify(body);
  const sig = createHmac("sha256", guardSecret()).update(json).digest("base64url");
  return `${b64url(json)}.${sig}`;
}

function parseToken(token: string): TokenBody | null {
  const [raw, sig] = token.split(".");
  if (!raw || !sig) return null;
  let json: string;
  try {
    json = Buffer.from(raw, "base64url").toString("utf8");
  } catch {
    return null;
  }
  const expected = createHmac("sha256", guardSecret()).update(json).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const body = JSON.parse(json) as TokenBody;
    if (!body?.t || !body?.n) return null;
    return body;
  } catch {
    return null;
  }
}

function hashAnswer(value: string) {
  return createHmac("sha256", guardSecret()).update(value.trim().toLowerCase()).digest("hex");
}

export function isTurnstileConfigured() {
  return Boolean(
    process.env.TURNSTILE_SECRET_KEY?.trim() &&
      process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim(),
  );
}

export function issueChallenge(): ChallengePayload {
  const n = b64url(`${Date.now()}-${Math.random()}`);
  if (isTurnstileConfigured()) {
    return { token: sign({ t: Date.now(), n }), mode: "turnstile" };
  }
  const a = 2 + Math.floor(Math.random() * 10);
  const b = 2 + Math.floor(Math.random() * 10);
  return {
    token: sign({ t: Date.now(), n, h: hashAnswer(String(a + b)) }),
    mode: "math",
    prompt: `What is ${a} + ${b}?`,
  };
}

export function honeypotFilled(website?: string | null) {
  return Boolean(website?.trim());
}

export function originAllowed(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const host = new URL(origin).hostname;
    return (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "elastictree.com" ||
      host === "www.elastictree.com" ||
      host.endsWith(".vercel.app")
    );
  } catch {
    return false;
  }
}

export async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) return { ok: false as const, configured: false };
  if (!token?.trim()) return { ok: false as const, configured: true };
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      secret,
      response: token.trim(),
      remoteip: ip,
    }),
  });
  if (!res.ok) return { ok: false as const, configured: true };
  const data = (await res.json()) as { success?: boolean };
  return { ok: data.success === true, configured: true };
}

export function verifyChallenge(token: string | undefined, answer: string | undefined) {
  if (!token?.trim()) return { ok: false, reason: "Please complete the human check." };
  const body = parseToken(token.trim());
  if (!body) return { ok: false, reason: "The human check expired. Please try again." };
  const age = Date.now() - body.t;
  if (age < MIN_AGE_MS) return { ok: false, reason: "Please wait a moment and try again." };
  if (age > MAX_AGE_MS) return { ok: false, reason: "The human check expired. Please try again." };
  if (body.h) {
    const got = hashAnswer(answer ?? "");
    const expected = Buffer.from(body.h);
    const actual = Buffer.from(got);
    if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
      return { ok: false, reason: "That answer is not quite right. Please try again." };
    }
  }
  return { ok: true };
}
