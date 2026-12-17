import { auth } from "@/auth";
import { issueBridgeCode, isSsoEnabled, accountsSignInUrl } from "@/lib/auth/users";
import { isAllowedBridgeReturnUrl } from "@/lib/auth/return-url";
import { sendVerifyEmail, sessionEmailVerified } from "@/lib/auth/verify-email";

/**
 * Studio entry bridge.
 * - If SSO session exists: redirect to returnUrl (cookie already set) or return {email, code}.
 * - If not: redirect to sign-in with returnUrl.
 * returnUrl must pass the host allowlist (see lib/auth/return-url.ts).
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const returnUrlRaw = searchParams.get("returnUrl")?.trim() || "";
  const format = searchParams.get("format") || "redirect";
  const site = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.elastictree.com"
  ).replace(/\/$/, "");

  if (!isSsoEnabled()) {
    return Response.json(
      { error: "SSO is not enabled", ssoEnabled: false },
      { status: 503 },
    );
  }

  const returnUrl =
    returnUrlRaw && isAllowedBridgeReturnUrl(returnUrlRaw) ? returnUrlRaw : "";

  const session = await auth();
  if (!session?.user?.email) {
    const signIn = accountsSignInUrl(returnUrl || undefined);
    if (format === "json") {
      return Response.json({ authenticated: false, signInUrl: signIn });
    }
    return Response.redirect(signIn);
  }

  const email = session.user.email;
  const provider = (session.user as { provider?: string }).provider;

  // Studios trust this email outright, so it must be one the person has
  // proved they own. Unconfirmed password accounts get a fresh link instead.
  if (!(await sessionEmailVerified(email, provider))) {
    try {
      await sendVerifyEmail(email);
    } catch (err) {
      console.error("[ET Auth] confirmation email failed", err);
    }
    if (format === "json") {
      return Response.json(
        { authenticated: true, emailVerified: false, email },
        { status: 403 },
      );
    }
    return Response.redirect(`${site}/accounts?confirm=sent`);
  }

  let code: string;
  try {
    code = await issueBridgeCode(email);
  } catch (err) {
    console.error("[ET Auth] issueBridgeCode failed", err);
    return Response.json(
      {
        error:
          "Sign-in bridge requires Upstash Redis in production. Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN.",
      },
      { status: 503 },
    );
  }

  if (format === "json") {
    return Response.json({
      authenticated: true,
      email,
      name: session.user.name ?? null,
      code,
    });
  }

  if (!returnUrl) {
    if (returnUrlRaw) {
      // Rejected by allowlist — never bounce a bridge code to an unknown host.
      return Response.redirect(`${site}/accounts`);
    }
    return Response.json({ authenticated: true, email, code });
  }

  try {
    const dest = new URL(
      returnUrl.startsWith("/") ? `${site}${returnUrl}` : returnUrl,
    );
    dest.searchParams.set("et_bridge", code);
    return Response.redirect(dest.toString());
  } catch {
    return Response.redirect(`${site}/accounts`);
  }
}
