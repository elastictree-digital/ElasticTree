import { issueChallenge } from "@/lib/form-guard";
import { clientIp, rateLimit, tooManyRequests } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const ip = clientIp(request);
  const limited = await rateLimit(`contact-challenge:${ip}`, {
    limit: 30,
    windowMs: 15 * 60_000,
  });
  if (!limited.success) return tooManyRequests(limited.resetMs);
  return Response.json(issueChallenge(), {
    headers: { "Cache-Control": "no-store" },
  });
}
