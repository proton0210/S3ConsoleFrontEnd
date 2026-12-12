"use client";

/**
 * Local preview stand-in for @clerk/nextjs, used only by `npm run dev:noauth`
 * (CLERK_BYPASS=1, see next.config.mjs). Everyone is signed out: it lets you
 * look at the public pages without Clerk keys and grants no access to
 * anything. It is never aliased in a production build.
 */
import type { ReactNode } from "react";

type WithChildren = { children?: ReactNode };

export const ClerkProvider = ({ children }: WithChildren) => <>{children}</>;
export const SignedIn = () => null;
export const SignedOut = ({ children }: WithChildren) => <>{children}</>;
export const SignInButton = ({ children }: WithChildren) => <>{children}</>;
export const SignUpButton = ({ children }: WithChildren) => <>{children}</>;
export const UserButton = () => null;

const Notice = ({ what }: { what: string }) => (
  <div className="surface mx-auto max-w-sm rounded-2xl p-8 text-center text-sm text-muted-foreground">
    {what} is turned off in this preview (<code>npm run dev:noauth</code>). Add your Clerk keys to
    <code> .env.local</code> and run <code>npm run dev</code> to use it.
  </div>
);
export const SignIn = () => <Notice what="Sign-in" />;
export const SignUp = () => <Notice what="Sign-up" />;

export const useUser = () => ({ isLoaded: true, isSignedIn: false, user: null });
export const useAuth = () => ({
  isLoaded: true,
  isSignedIn: false,
  userId: null,
  getToken: async () => null,
  signOut: async () => {},
});
export const useClerk = () => ({
  loaded: true,
  signOut: async () => {},
  openSignIn: () => {},
  openUserProfile: () => {},
  redirectToSignIn: () => {},
});
