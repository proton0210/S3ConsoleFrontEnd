import Link from "next/link";

import Footer from "@/components/sections/footer";
import Header from "@/components/sections/header";
import { buttonVariants } from "@/components/ui/button";

// Themed 404: the default one ignores the site's light/dark choice.
export default function NotFound() {
  return (
    <div className="theme-scope flex min-h-screen flex-col">
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">404</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
          This page could not be found
        </h1>
        <p className="mt-3 max-w-md text-muted-foreground">
          The link may be old, or the page may have moved.
        </p>
        <Link href="/" className={buttonVariants({ className: "mt-8" })}>
          Back to home
        </Link>
      </main>
      <Footer />
    </div>
  );
}
