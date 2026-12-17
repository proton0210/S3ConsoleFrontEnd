import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, FolderOpen, Globe, Terminal, X } from "lucide-react";

import Section from "@/components/section";

/* ------------------------------------------------------------------ */
/* "Why not just…": the three things a visitor already has. Each card  */
/* says what that tool is good at before it says where it runs out,    */
/* and the section ends with who should not buy Buckets. Three         */
/* visitors asked exactly this in December 2026; a page that only      */
/* praised itself gave them no reason to believe the rest.             */
/*                                                                     */
/* Copy rules are in docs/MARKETING_CLAIMS_AND_VALIDATION.md: no other */
/* S3 client is named, cost findings need an AWS connection, search is */
/* across the buckets of one account, Time Travel needs versioning,    */
/* and the CLI's own --dryrun is acknowledged.                         */
/* ------------------------------------------------------------------ */
const Code = ({ children }: { children: ReactNode }) => (
  <code className="rounded border border-border bg-foreground/[0.04] px-1 py-0.5 font-mono text-[0.85em] text-foreground/80">
    {children}
  </code>
);

const ROWS: { icon: typeof Terminal; tool: string; keep: ReactNode; runsOut: ReactNode; adds: ReactNode }[] = [
  {
    icon: Terminal,
    tool: "The CLI",
    keep: (
      <>
        Scripts, pipelines, everyday <Code>cp</Code> and <Code>sync</Code>.
      </>
    ),
    runsOut: (
      <>
        The job you do twice a year and must get right. Rolling a prefix back is{" "}
        <Code>list-object-versions</Code>, <Code>jq</Code> and a loop, plus delete markers and pagination.{" "}
        <Code>--dryrun</Code> lists keys, not request counts or cost.
      </>
    ),
    adds: "Pick a time, review what changed, restore (needs versioning). A rename shows its request count and cost before it starts.",
  },
  {
    icon: FolderOpen,
    tool: "A free S3 browser",
    keep: "Browsing, uploads, downloads, a share link.",
    runsOut: "It is built for moving files, not for changing a bucket you can't afford to get wrong.",
    adds: "A point-in-time restore you review first, cost findings with a drafted lifecycle fix (AWS connections), and AI agent access where every write waits for your approval.",
  },
  {
    icon: Globe,
    tool: "The S3 console",
    keep: "One-off settings, and every new S3 feature first.",
    runsOut: "Browsing is by prefix, and recovery means showing versions and acting on the ones you select.",
    adds: "Search across the buckets in an account, a restore of a whole prefix planned before it is applied, and your saved accounts one click apart.",
  },
];

const NOT_FOR = [
  "You only browse and move files. A free browser does that well.",
  "Everything you do in S3 is already scripted and tested.",
];

export default function WhyNot() {
  return (
    <Section
      id="why"
      title="Why Buckets"
      subtitle="Already use the CLI or a free S3 browser? Keep them."
      description="Buckets doesn't replace either one. It is for the S3 jobs where a mistake is expensive."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {ROWS.map(({ icon: Icon, tool, keep, runsOut, adds }) => (
          <div key={tool} className="surface flex flex-col rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-foreground/[0.06] text-foreground">
                <Icon className="h-4 w-4" />
              </span>
              <h3 className="text-lg font-semibold text-foreground">{tool}</h3>
            </div>
            <dl className="mt-5 flex flex-1 flex-col gap-4 text-sm leading-6">
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">Keep it for</dt>
                <dd className="mt-1 text-foreground">{keep}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  Where it runs out
                </dt>
                <dd className="mt-1 text-muted-foreground">{runsOut}</dd>
              </div>
              <div className="mt-auto rounded-xl border border-primary/25 bg-primary/[0.05] p-4">
                <dt className="text-xs font-medium uppercase tracking-[0.14em] text-primary">What Buckets adds</dt>
                <dd className="mt-1 text-foreground">{adds}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>

      <div className="surface mt-5 grid gap-8 rounded-2xl p-6 md:grid-cols-2 md:p-8">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Don&apos;t buy Buckets if…</h3>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
            {NOT_FOR.map((line) => (
              <li key={line} className="flex gap-3">
                <X aria-hidden className="mt-1 h-4 w-4 shrink-0 text-muted-foreground/70" />
                <span>{line}</span>
              </li>
            ))}
            <li className="flex gap-3">
              <X aria-hidden className="mt-1 h-4 w-4 shrink-0 text-muted-foreground/70" />
              <span>
                Your organization only allows approved software. Send your IT team the{" "}
                <Link
                  href="/trust/it-review"
                  className="font-medium text-foreground underline decoration-primary/50 underline-offset-4 hover:text-primary"
                >
                  review summary
                </Link>{" "}
                first.
              </span>
            </li>
          </ul>
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="text-lg font-semibold text-foreground">If one of those jobs is yours</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Try it on your own buckets for 14 days. No card, no signup. Start with a read-only profile if you prefer.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href="/downloads"
              className="glass-primary group inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground"
            >
              Download free trial
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/blog/buckets-vs-aws-console"
              className="text-sm font-medium text-foreground underline decoration-primary/50 underline-offset-4 hover:text-primary"
            >
              Buckets and the S3 console, side by side
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
