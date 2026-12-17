/**
 * /s3-compatible: Buckets for storage other than Amazon S3.
 *
 * Every provider fact on this page comes from src/lib/providers.ts, which reads
 * the desktop app's own provider registry (scripts/sync-providers.mjs). Do not
 * type capability claims into this file by hand. Copy rules are in
 * docs/MARKETING_CLAIMS_AND_VALIDATION.md, "Storage providers".
 *
 * Server component, so the whole page is in the initial HTML.
 */
import Link from "next/link";
import Script from "next/script";
import { FaApple, FaLinux, FaWindows } from "react-icons/fa";
import { ArrowRight, ArrowUpRight, Check, Download, Minus } from "lucide-react";

import Footer from "@/components/sections/footer";
import Header from "@/components/sections/header";
import { ProductShot } from "@/components/product-shot";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import {
  AWS_ONLY,
  CAPABILITIES,
  CAPABILITY_LABELS,
  COMPATIBLE_PROVIDERS,
  DESKTOP_VERSION,
  EVERYWHERE,
  EVERYWHERE_NOTE,
  HOSTED_PROVIDERS,
  NIGHTLY_TESTED,
  NIGHTLY_TESTED_NAMES,
  SELF_HOSTED_PROVIDERS,
  STATUS_LABELS,
  STATUS_MEANING,
  TRADEMARK_NOTE,
  joinNames,
  type CapabilityStatus,
  type Provider,
} from "@/lib/providers";
import { cn } from "@/lib/utils";

const LEAD = ["cloudflare-r2", "backblaze-b2", "minio"];
const leadNames = COMPATIBLE_PROVIDERS.filter((p) => LEAD.includes(p.id)).map((p) => p.name);
const otherCount = COMPATIBLE_PROVIDERS.length - leadNames.length;
const allNames = joinNames(COMPATIBLE_PROVIDERS.map((p) => p.name));

const FAQS = [
  {
    q: "Which S3-compatible providers does Buckets support?",
    a: `Buckets has presets for ${allNames}. A preset builds the endpoint from one or two values, such as an account ID, a region or your server's address. Any other service that speaks the S3 API connects as a custom endpoint.`,
  },
  {
    q: "Do all Buckets features work with Cloudflare R2, Backblaze B2 or MinIO?",
    a: `Everyday work uses only standard S3 calls: browsing, uploads and downloads, previews, edit in place, Finder drives (Explorer drives with the direct Windows installer) and AI agent access. ${EVERYWHERE_NOTE} Bucket settings follow what each provider documents, so a setting the provider lacks is hidden instead of failing. Two features need more than that: Time Travel needs versioning, and Drop Zones need browser form uploads, which Cloudflare R2 and Backblaze B2 do not accept. Tools built on AWS services need an AWS connection: ${AWS_ONLY.slice(0, 5).join(", ")}.`,
  },
  {
    q: "How do I connect Cloudflare R2?",
    a: "In Buckets, choose S3-compatible, pick Cloudflare R2 and enter your Cloudflare Account ID with an access key and secret, then choose Test & connect. The preset builds the account-level endpoint and uses the signing Region auto. Separate presets cover R2's EU and FedRAMP jurisdictions.",
  },
  {
    q: "Can I connect a self-hosted MinIO, Ceph or Garage server with a private certificate?",
    a: "Yes. Pick the server's preset and enter its address. If it uses a certificate from a private authority, add that CA file in the connection form: Buckets trusts it for that endpoint only and stores only the file path. Path-style addressing is on by default for self-hosted servers.",
  },
  {
    q: "Can I use Amazon S3 and other providers in the same app?",
    a: "Yes. One license covers every connection. S3-compatible endpoints and keys are saved in the same OS-backed encrypted credential store as AWS access keys, and requests go straight from your computer to each provider.",
  },
  {
    q: "Is Buckets affiliated with these providers?",
    a: TRADEMARK_NOTE,
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
    { "@type": "ListItem", position: 2, name: "S3-Compatible Storage", item: `${siteConfig.url}/s3-compatible` },
  ],
};

/* ------------------------------------------------------------------ */

function StatusMark({ status, note }: { status: CapabilityStatus; note?: string }) {
  const label = STATUS_LABELS[status] + (note ? `: ${note}` : "");
  const common = "inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold";
  return (
    <span title={label} className="inline-flex">
      {status === "supported" && (
        <span className={cn(common, "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400")}>
          <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
        </span>
      )}
      {status === "partial" && (
        <span className={cn(common, "bg-amber-500/15 text-amber-700 dark:text-amber-400")} aria-hidden>
          ½
        </span>
      )}
      {status === "unsupported" && (
        <span className={cn(common, "bg-muted text-muted-foreground")}>
          <Minus className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
        </span>
      )}
      {status === "unknown" && (
        <span className={cn(common, "border border-dashed border-border text-muted-foreground")} aria-hidden>
          ?
        </span>
      )}
      <span className="sr-only">{label}</span>
    </span>
  );
}

function byStatus(p: Provider, status: CapabilityStatus) {
  return CAPABILITIES.filter((c) => p.matrix[c]?.status === status);
}

function ProviderCard({ p }: { p: Provider }) {
  const rows: { status: CapabilityStatus; caps: string[] }[] = (
    ["supported", "partial", "unsupported", "unknown"] as CapabilityStatus[]
  ).map((status) => ({ status, caps: byStatus(p, status) }));
  const partialNotes = byStatus(p, "partial").map((c) => `${CAPABILITY_LABELS[c]}: ${p.matrix[c].note}`);
  return (
    <article id={p.id} className="scroll-mt-24 flex flex-col rounded-2xl border border-border bg-card p-6">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-lg font-semibold text-foreground">{p.name}</h3>
        {NIGHTLY_TESTED.includes(p.id) && (
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
            Nightly tested
          </span>
        )}
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        <span className="font-medium text-foreground/80">You enter:</span> {p.youEnter}
      </p>
      {p.extra && <p className="mt-1 text-sm text-muted-foreground">{p.extra}</p>}
      <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
        {rows
          .filter((r) => r.caps.length > 0)
          .map((r) => (
            <div key={r.status} className="flex gap-3">
              <dt className="mt-0.5 shrink-0">
                <StatusMark status={r.status} />
              </dt>
              <dd className="text-foreground/85">
                <span className="font-medium text-foreground">{STATUS_LABELS[r.status]}:</span>{" "}
                {r.caps.map((c) => CAPABILITY_LABELS[c]).join(", ")}
              </dd>
            </div>
          ))}
      </dl>
      {(partialNotes.length > 0 || p.limitations.length > 0) && (
        <ul className="mt-4 space-y-1.5 text-[13px] leading-5 text-muted-foreground">
          {[...p.limitations, ...partialNotes].map((line) => (
            <li key={line} className="flex gap-2">
              <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      )}
      <a
        href={p.documentationUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium text-primary hover:underline"
      >
        {p.name} S3 docs
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
      </a>
    </article>
  );
}

function Legend() {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
      {(Object.keys(STATUS_LABELS) as CapabilityStatus[]).map((s) => (
        <li key={s} className="flex items-center gap-2">
          <StatusMark status={s} />
          <span>
            <span className="font-medium text-foreground/85">{STATUS_LABELS[s]}.</span> {STATUS_MEANING[s]}
          </span>
        </li>
      ))}
    </ul>
  );
}

function MatrixTable() {
  const groups = [
    { label: "Hosted", providers: HOSTED_PROVIDERS },
    { label: "Self-hosted", providers: SELF_HOSTED_PROVIDERS },
  ];
  return (
    // relative: the sr-only labels are absolutely positioned, and without a
    // positioned scroller they escape it and widen the page on phones.
    <div className="relative overflow-x-auto rounded-2xl border border-border bg-card">
      <table className="w-full min-w-[960px] border-collapse text-sm">
        <caption className="sr-only">S3 features each provider documents, as recorded in Buckets {DESKTOP_VERSION}</caption>
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="sticky left-0 z-10 bg-card px-4 py-3 text-left font-semibold text-foreground">
              Provider
            </th>
            {CAPABILITIES.map((c) => (
              <th key={c} scope="col" className="px-2 py-3 text-center align-bottom text-xs font-medium leading-4 text-muted-foreground">
                {CAPABILITY_LABELS[c]}
              </th>
            ))}
          </tr>
        </thead>
        {groups.map((g) => (
          <tbody key={g.label}>
            <tr className="border-b border-border bg-muted/40">
              <th
                scope="colgroup"
                colSpan={CAPABILITIES.length + 1}
                className="sticky left-0 px-4 py-2 text-left text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
              >
                {g.label}
              </th>
            </tr>
            {g.providers.map((p) => (
              <tr key={p.id} className="border-b border-border last:border-b-0">
                <th scope="row" className="sticky left-0 z-10 bg-card px-4 py-2.5 text-left font-medium text-foreground">
                  <a href={`#${p.id}`} className="hover:text-primary">
                    {p.name}
                  </a>
                </th>
                {CAPABILITIES.map((c) => (
                  <td key={c} className="px-2 py-2.5 text-center">
                    <StatusMark status={p.matrix[c].status} note={p.matrix[c].note} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

export default function S3CompatiblePage() {
  return (
    <>
      <Header />
      <Script
        id="ld-faq-s3-compatible"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Script
        id="ld-bc-s3-compatible"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <main className="min-h-screen">
        {/* Hero */}
        <section className="mx-auto max-w-5xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
          <nav className="mb-4 text-xs text-muted-foreground" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground/80">S3-Compatible Storage</span>
          </nav>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            One S3 client for {leadNames.join(", ")} and {otherCount} more
          </h1>
          <p className="mb-8 max-w-3xl text-lg text-muted-foreground">
            Buckets speaks the S3 API, so the app you use for Amazon S3 also connects to the storage built on it. Pick a
            preset, enter an account ID, a region or your server&apos;s address, and Buckets builds the endpoint, tests
            it and shows which S3 features that provider supports.
          </p>
          <div className="mb-6 flex flex-wrap gap-3">
            <Link href="/downloads">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Download className="mr-2 h-4 w-4" />
                Download free trial
              </Button>
            </Link>
            <Link href="#compare">
              <Button size="lg" variant="outline">
                Compare providers
              </Button>
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <FaApple className="h-4 w-4" /> macOS
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FaWindows className="h-4 w-4" /> Windows 10 &amp; 11
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FaLinux className="h-4 w-4" /> Linux
            </span>
            <span className="text-muted-foreground/70">·</span>
            <span>14-day trial · No credit card</span>
          </div>
          <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2 text-sm">
            {[
              ["#hosted", "Hosted storage"],
              ["#self-hosted", "Self-hosted servers"],
              ["#custom", "Custom endpoint"],
              ["#compare", "Compare features"],
              ["#aws-only", "What needs AWS"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="rounded-full border border-border px-3 py-1.5 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                {label}
              </a>
            ))}
          </nav>
        </section>

        {/* Screenshot */}
        <section className="mx-auto max-w-5xl px-4 pb-8 sm:px-6 lg:px-8">
          <figure className="mx-auto max-w-[720px]">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_40px_100px_-40px_rgb(20_15_10/0.35)]">
              <ProductShot name="compatible-matrix" priority sizes="(max-width: 768px) 100vw, 720px" />
            </div>
            <figcaption className="mt-3 text-center text-sm text-muted-foreground">
              The compatibility preview Buckets shows before you connect, here for MinIO (sample data).
            </figcaption>
          </figure>
        </section>

        {/* Hosted */}
        <section id="hosted" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="mb-3 text-3xl font-bold text-foreground">Hosted S3-compatible storage</h2>
          <p className="mb-8 max-w-3xl text-muted-foreground">
            {HOSTED_PROVIDERS.length} presets. Each one builds the endpoint and signing Region from the value your
            provider gives you, so there is no URL template to fill in.
          </p>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {HOSTED_PROVIDERS.map((p) => (
              <ProviderCard key={p.id} p={p} />
            ))}
          </div>
        </section>

        {/* Self-hosted */}
        <section id="self-hosted" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="mb-3 text-3xl font-bold text-foreground">Self-hosted servers</h2>
          <p className="mb-8 max-w-3xl text-muted-foreground">
            Enter your server&apos;s address. Path-style addressing is on by default, and a private CA certificate can be
            trusted for that endpoint alone. {joinNames(NIGHTLY_TESTED_NAMES)} run in the app&apos;s nightly
            compatibility tests, which create, upload, copy, list, presign and delete against a real server.
          </p>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SELF_HOSTED_PROVIDERS.map((p) => (
              <ProviderCard key={p.id} p={p} />
            ))}
          </div>
        </section>

        {/* Custom */}
        <section id="custom" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 className="mb-3 text-2xl font-bold text-foreground">Any other S3-compatible endpoint</h2>
            <p className="max-w-3xl text-muted-foreground">
              Not on the list? Enter the endpoint, the signing Region (or auto), your keys and the addressing style,
              then choose Test &amp; connect. Connecting checks that the keys can list buckets; S3-compatible does not
              mean every S3 call is implemented, so try the operations you rely on during the trial.
            </p>
          </div>
        </section>

        {/* Matrix */}
        <section id="compare" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="mb-3 text-3xl font-bold text-foreground">Compare S3 features by provider</h2>
          <p className="mb-6 max-w-3xl text-muted-foreground">
            What each provider documents, with the links above as sources, exactly as Buckets {DESKTOP_VERSION} records
            it. A status describes the provider&apos;s documentation, not a test we ran.
          </p>
          <div className="mb-5">
            <Legend />
          </div>
          <p className="mb-2 text-xs text-muted-foreground sm:hidden" aria-hidden>
            Swipe the table to see all {CAPABILITIES.length} features →
          </p>
          <MatrixTable />
        </section>

        {/* Everywhere vs AWS-only */}
        <section id="aws-only" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-7">
              <h2 className="text-xl font-semibold text-foreground">Built on standard S3 calls</h2>
              <p className="mt-2 text-sm text-muted-foreground">{EVERYWHERE_NOTE}</p>
              <ul className="mt-4 space-y-2.5">
                {EVERYWHERE.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-7">
              <h2 className="text-xl font-semibold text-foreground">Needs an AWS connection</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                These are built on AWS services, so Buckets switches them off for S3-compatible connections instead of
                letting them fail.
              </p>
              <ul className="mt-4 space-y-2.5">
                {AWS_ONLY.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Minus className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
              <Link href="/aws-s3-client" className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                Buckets for Amazon S3
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Setup steps for each preset are in the{" "}
            <Link href="/docs/s3-compatible-connections" className="text-primary hover:underline">
              S3-compatible connections guide
            </Link>
            .
          </p>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-3xl font-bold text-foreground">Frequently asked questions</h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-1 font-semibold text-foreground">
                  <span>{f.q}</span>
                  <span className="text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-foreground/80">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="mb-3 text-3xl font-bold text-foreground">Try it on your own buckets, free for 14 days</h2>
          <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
            Every feature on macOS, Windows and Linux, no credit card. Connect the provider you use and check the
            operations you need before you buy.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/downloads">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Download className="mr-2 h-4 w-4" />
                Download Buckets
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline">
                See pricing
              </Button>
            </Link>
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-xs text-muted-foreground">{TRADEMARK_NOTE}</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
