/**
 * Local preview stand-in for @clerk/nextjs/server, used only by
 * `npm run dev:noauth` (CLERK_BYPASS=1, see next.config.mjs). Every request is
 * signed out, so protected API routes answer 401 and account pages send you
 * to sign-in. It is never aliased in a production build.
 */
import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";

const signedOut = {
  userId: null,
  sessionClaims: null,
  getToken: async () => null,
  protect: async () => {},
  redirectToSignIn: () => NextResponse.next(),
};

export async function auth() {
  return signedOut;
}

export async function currentUser() {
  return null;
}

export const createRouteMatcher = () => () => true;

type AuthFn = (() => Promise<typeof signedOut>) & { protect: () => Promise<void> };
type Handler = (auth: AuthFn, req: NextRequest, event: NextFetchEvent) => unknown;

export const clerkMiddleware = (handler: Handler) => async (req: NextRequest, event: NextFetchEvent) => {
  const authFn = Object.assign(async () => signedOut, { protect: async () => {} });
  const res = await handler(authFn, req, event);
  return (res as Response | undefined) ?? NextResponse.next();
};
