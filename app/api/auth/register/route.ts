import { createPasswordUser, isSsoEnabled } from "@/lib/auth/users";
import { sendVerifyEmail } from "@/lib/auth/verify-email";
import { clientIp, rateLimit, tooManyRequests } from "@/lib/rate-limit";

export async function POST(request: Request) {
  if (!isSsoEnabled() && process.env.NODE_ENV === "production") {
    return Response.json(
      { error: "Registration via SSO is not enabled yet." },
      { status: 503 },
    );
  }

  const ip = clientIp(request);
  const limited = await rateLimit(`auth-register:${ip}`, {
    limit: 5,
    windowMs: 15 * 60_000,
  });
  if (!limited.success) return tooManyRequests(limited.resetMs);

  const body = (await request.json().catch(() => ({}))) as {
    email?: string;
    password?: string;
    name?: string;
  };
  const email = body.email?.trim().toLowerCase() ?? "";
  const password = body.password ?? "";
  const name = body.name?.trim();

  try {
    const user = await createPasswordUser({ email, password, name });
    // The account can sign in now, but studios and staff access wait until
    // the address is confirmed from its inbox.
    let devVerifyUrl: string | undefined;
    try {
      devVerifyUrl = (await sendVerifyEmail(user.email)).devUrl;
    } catch (err) {
      console.error("[ET Auth] confirmation email failed", err);
    }
    return Response.json({ ok: true, email: user.email, verifyEmailSent: true, devVerifyUrl });
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "Could not register" },
      { status: 400 },
    );
  }
}
