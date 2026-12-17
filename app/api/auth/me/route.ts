import { auth } from "@/auth";
import { isSsoEnabled } from "@/lib/auth/users";
import { sessionEmailVerified } from "@/lib/auth/verify-email";

/** Studio-friendly session probe (NextAuth keeps GET /api/auth/session for the client). */
export async function GET() {
  const session = await auth();
  if (!session?.user?.email) {
    return Response.json({
      authenticated: false,
      ssoEnabled: isSsoEnabled(),
    });
  }
  // Studios must not grant plans or staff access while emailVerified is false.
  const emailVerified = await sessionEmailVerified(
    session.user.email,
    (session.user as { provider?: string }).provider,
  );
  return Response.json({
    authenticated: true,
    ssoEnabled: isSsoEnabled(),
    user: {
      emailVerified,
      email: session.user.email,
      name: session.user.name ?? null,
      id: (session.user as { id?: string }).id ?? null,
    },
  });
}
