"use client";

/**
 * Clerk's own UI (sign-in and sign-up cards, the account menu) does not read
 * the site's CSS, so it would stay light inside a dark page. These wrappers
 * hand Clerk a matching palette for the current theme.
 */
import { SignIn, SignUp, UserButton } from "@clerk/nextjs";
import { useTheme } from "next-themes";
import { useSyncExternalStore, type ComponentProps } from "react";

const LIGHT = {
  colorPrimary: "#c1510f",
  colorBackground: "#ffffff",
  colorText: "#131316",
  colorTextSecondary: "#5c5c66",
  colorInputBackground: "#ffffff",
  colorInputText: "#131316",
  colorNeutral: "#131316",
  colorTextOnPrimaryBackground: "#ffffff",
  borderRadius: "0.9rem",
};

const DARK = {
  colorPrimary: "#f58a3c",
  colorBackground: "#141418",
  colorText: "#f4f4f6",
  colorTextSecondary: "#a5a5b0",
  colorInputBackground: "#1c1c22",
  colorInputText: "#f4f4f6",
  colorNeutral: "#ffffff",
  colorTextOnPrimaryBackground: "#1a1208",
  borderRadius: "0.9rem",
};

const noopSubscribe = () => () => {};

/** Clerk `appearance` for the theme now showing (light until mounted). */
export function useClerkAppearance() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const dark = mounted && resolvedTheme === "dark";
  return { variables: dark ? DARK : LIGHT };
}

export function ThemedSignIn(props: ComponentProps<typeof SignIn>) {
  return <SignIn appearance={useClerkAppearance()} {...props} />;
}

export function ThemedSignUp(props: ComponentProps<typeof SignUp>) {
  return <SignUp appearance={useClerkAppearance()} {...props} />;
}

export function ThemedUserButton(props: ComponentProps<typeof UserButton>) {
  return <UserButton appearance={useClerkAppearance()} {...props} />;
}
