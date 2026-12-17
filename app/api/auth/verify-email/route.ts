import { consumeVerifyToken } from "@/lib/auth/verify-email";
import { clientIp, rateLimit, tooManyRequests } from "@/lib/rate-limit";

/** Opened from the confirmation email. */
export async function GET(request: Request) {
  const ip = clientIp(request);
  const limited = await rateLimit(`auth-verify:${ip}`, {
    limit: 20,
    windowMs: 15 * 60_000,
  });
  if (!limited.success) return tooManyRequests(limited.resetMs);

  const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.elastictree.com").replace(
    /\/$/,
    "",
  );
  const token = new URL(request.url).searchParams.get("token")?.trim() ?? "";
  const email = token ? await consumeVerifyToken(token) : null;
  return Response.redirect(`${site}/accounts?verified=${email ? "1" : "0"}`);
}
