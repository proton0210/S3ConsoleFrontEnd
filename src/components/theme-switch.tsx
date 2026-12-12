"use client";

import { Moon, Sun } from "lucide-react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { cn } from "@/lib/utils";

/**
 * Routes that had a dark variant before dark mode became site-wide. Every
 * page follows the toggle now (the dark tokens live on <html data-theme>),
 * so the switch shows everywhere; kept for callers that import it.
 */
export const THEMED_ROUTES = new Set(["/", "/pricing", "/downloads", "/account/billing", "/account/invoices", "/account/team"]);

/* ------------------------------------------------------------------ */
/* The theme turns behind a band of colour: the page leans in towards  */
/* the switch, the theme changes, and a band comes down the screen     */
/* with the new theme behind it. It is the Liquid Glass kit's          */
/* `sweepPage`, with the numbers and the two palettes its own docs     */
/* site uses for its theme switch (orange to indigo on the way to      */
/* dark, teal to indigo on the way to light). Where it cannot play     */
/* (reduced motion, no WebGL2, no View Transitions) the theme is set   */
/* at once, as before.                                                 */
/* ------------------------------------------------------------------ */
const TURN = {
  look: "band" as const,
  gather: 620,
  hold: 1,
  strike: 1,
  snap: 440,
  release: 220,
  run: 2700,
  tight: 28,
  curve: 0.12,
  alpha: 1.1,
  brightness: 1.15,
  dim: 1.15,
  swell: 0.15,
  tones: 0,
  soft: 1.2,
  dusk: 0.09,
};
const PALETTE = {
  dark: { a: [0.6845, 0.4668, 0.5485], b: [0.3523, 0.3275, 0.4449], c: [0.5, 0.5, 0.5], d: [0.8777, 0.2144, 0.525] },
  light: { a: [0.2145, 0.5587, 0.8347], b: [0.258, 0.2285, 0.173], c: [0.5, 0.5, 0.5], d: [0.3511, 0.9302, 0.6401] },
};

// Fetched when the switch is first reached for, so it costs nothing on load.
const loadSweep = () => import("@/components/liquid-glass/glass-sweep");
const warmTurn = () => void loadSweep().catch(() => {});

function turnTheme(next: "light" | "dark", control: Element, setTheme: (theme: string) => void) {
  // The picture of the new page is taken right after `change`, so the
  // attribute is written at once; next-themes then stores the choice.
  const change = () => {
    document.documentElement.setAttribute("data-theme", next);
    flushSync(() => setTheme(next));
  };
  loadSweep().then(
    ({ sweepFrom, sweepPage }) => {
      const { at, keep, above } = sweepFrom(control, "center");
      const played = sweepPage({
        at,
        keep,
        above,
        from: "top",
        colors: null,
        tune: { ...TURN, palette: PALETTE[next] },
        work: Promise.resolve(),
        change,
      });
      if (!played) setTheme(next);
    },
    () => setTheme(next)
  );
}

const noopSubscribe = () => () => {};

export function ThemeSwitch({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  // The stored choice is only known in the browser; render the light
  // state on the server and first client pass to avoid a hydration mismatch.
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  const isDark = mounted && resolvedTheme === "dark";
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={(e) => turnTheme(isDark ? "light" : "dark", e.currentTarget, setTheme)}
      onPointerEnter={warmTurn}
      onFocus={warmTurn}
      aria-label={label}
      title={label}
      className={cn(
        "relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      <Sun
        className={cn(
          "h-4 w-4 transition-all duration-300",
          isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
        )}
      />
      <Moon
        className={cn(
          "absolute h-4 w-4 transition-all duration-300",
          isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
        )}
      />
    </button>
  );
}
