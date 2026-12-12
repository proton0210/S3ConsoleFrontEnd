"use client";

import Drawer from "@/components/drawer";
import { Icons } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import Menu from "@/components/menu";
import { GlassBadge, GlassButton } from "@/components/liquid-glass";
import { ThemeSwitch } from "@/components/theme-switch";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import { ThemedUserButton } from "@/components/auth/clerk-theme";
import { ArrowRight } from "lucide-react";
import { track } from "@/lib/analytics";
import { SUITE_PATH, SUITE_PRICE_USD, SUITE_SAVINGS_USD } from "@/lib/suite-offer";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isDownloadsPage = pathname === "/downloads";
  // Home-page promo for the Tables + Buckets Suite; folds away on scroll.
  const isHomePage = pathname === "/";
  const showPromoBar = isHomePage && !scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-b border-[hsl(var(--glass-edge))] bg-background/60 shadow-[0_10px_30px_-20px_rgb(30_20_60/0.35)] backdrop-blur-2xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent"
      )}
    >
      {isHomePage && (
        <div
          className={cn(
            "overflow-hidden bg-[hsl(240_14%_7%)] text-white transition-all duration-300 ease-in-out",
            showPromoBar ? "max-h-12 opacity-100" : "max-h-0 opacity-0"
          )}
          aria-hidden={!showPromoBar}
        >
          <div className="container flex min-h-10 items-center justify-center gap-3 px-4 py-2 text-xs sm:text-[13px]" aria-live="polite">
            <GlassBadge className="bg-primary text-white">New</GlassBadge>
            <span className="font-medium">
              Tables + Buckets Suite<span className="hidden sm:inline"> — both Lifetime licenses for ${SUITE_PRICE_USD}</span>
            </span>
            <span className="hidden text-white/60 sm:inline">Save ${SUITE_SAVINGS_USD}</span>
            <Link
              href={SUITE_PATH}
              className="inline-flex items-center gap-1 font-medium text-[hsl(28_96%_64%)] underline-offset-4 hover:underline"
              tabIndex={showPromoBar ? 0 : -1}
              onClick={() => track("cta_clicked", { cta: "suite_promo", location: "header" })}
            >
              See the Suite →
            </Link>
          </div>
        </div>
      )}
      <div className="container flex h-16 items-center justify-between">
        <Link
          href="/"
          title="brand-logo"
          aria-label={`${siteConfig.name} home`}
          className="group flex items-center gap-2.5"
        >
          <Icons.logo
            className="h-9 w-9 object-contain drop-shadow-[0_6px_16px_rgba(234,120,40,0.35)] transition-transform duration-300 group-hover:-translate-y-0.5"
            priority
          />
          <span className="flex flex-col leading-none">
            <span className="text-lg font-semibold tracking-[-0.03em] text-foreground">
              {siteConfig.shortName}
            </span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              by {siteConfig.publisherName}
            </span>
          </span>
        </Link>

        {!isDownloadsPage && (
          <nav className="glass-control absolute left-1/2 hidden -translate-x-1/2 rounded-full p-[3px] lg:block">
            <Menu />
          </nav>
        )}

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeSwitch className="h-10 w-10" />
          <SignedOut>
            <Link
              href="/sign-in"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "h-10 text-muted-foreground hover:text-foreground"
              )}
            >
              Sign in
            </Link>
            <GlassButton asChild material="tinted" className="bg-primary text-primary-foreground">
              <Link href="/downloads" className="group">
                Download
                <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </GlassButton>
          </SignedOut>
          <SignedIn>
                    <Link href="/account/invoices" className={buttonVariants({ variant: "ghost", size: "sm" })}>Invoices</Link>
            <Link
              href="/account/billing"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "text-muted-foreground hover:text-foreground"
              )}
            >
              Billing
            </Link>
            {!isDownloadsPage && (
              <GlassButton asChild material="tinted" className="bg-primary text-primary-foreground">
                <Link href="/downloads">Download Buckets</Link>
              </GlassButton>
            )}
            <ThemedUserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
        <div className="flex items-center gap-3 text-foreground lg:hidden">
          <ThemeSwitch />
          <Drawer />
        </div>
      </div>
    </header>
  );
}
