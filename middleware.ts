import { NextResponse } from "next/server";
import { clerkMiddleware, createRouteMatcher, clerkClient } from "@clerk/nextjs/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const isPublicRoute = createRouteMatcher(["/", "/sign-in(.*)", "/sign-up(.*)", "/auth/(.*)", "/verify-email(.*)", "/api/stripe/(.*)", "/card/(.*)", "/u/(.*)", "/pricing(.*)", "/templates(.*)"]);
const isAuthRoute = createRouteMatcher(["/sign-in(.*)", "/sign-up(.*)", "/auth/(.*)"]);

const ratelimit =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Ratelimit({
        redis: Redis.fromEnv(),
        limiter: Ratelimit.slidingWindow(5, "15 m"),
      })
    : null;

export default clerkMiddleware(async (auth, req) => {
  const host = req.headers.get("host") || "";
  // Placeholder: custom domain routing by host can be added here.
  void host;

  if (isAuthRoute(req) && ratelimit) {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    const { success } = await ratelimit.limit(ip);
    if (!success) {
      const { userId } = auth();
      if (userId) {
        await clerkClient.users.updateUser(userId, { publicMetadata: { accountLocked: true } });
      }
      return new Response("Too many attempts - account temporarily locked.", { status: 423 });
    }
  }

  if (!isPublicRoute(req)) {
    const { sessionClaims } = auth();
    if (sessionClaims?.email_verified !== true) {
      return NextResponse.redirect(new URL("/verify-email", req.url));
    }

    if (sessionClaims?.publicMetadata?.plan === "business") {
      const mfaEnabled = (sessionClaims as any)?.mfa?.enabled;
      if (!mfaEnabled) {
        return NextResponse.redirect(new URL("/enable-2fa", req.url));
      }
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
