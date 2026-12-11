import { ArrowLeft, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaLinkedinIn } from "react-icons/fa6";

import { DrawnRail } from "@/components/team/drawn-rail";
import { siteConfig } from "@/lib/config";
import { INTERNS, INTERNSHIP_DATES, type Intern } from "@/lib/team";

/**
 * /team/[slug]. Motion is limited to two moments: the portrait is unveiled on
 * load (CSS, so it paints before hydration), and the week-by-week rail draws
 * itself once it scrolls into view.
 */
export function InternProfile({ intern }: { intern: Intern }) {
  const others = INTERNS.filter((other) => other.slug !== intern.slug);

  return (
    <article className="mx-auto max-w-6xl px-5 pb-24 pt-8 sm:px-10 md:pt-12">
      <Link
        href="/team"
        className="inline-flex items-center gap-1.5 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        All interns
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div
            className="team-unveil relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[1.75rem] bg-muted shadow-frame lg:max-w-none"
            style={{ animationDelay: "0.1s" }}
          >
            <Image
              src={intern.photo}
              alt={`Portrait of ${intern.name}`}
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 1024px) 420px, 384px"
              style={{ objectPosition: intern.photoPosition }}
              className="object-cover"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-black/5 dark:ring-white/10"
            />
          </div>
        </div>

        <div className="hero-rise" style={{ animationDelay: "0.35s" }}>
          <h1 className="text-balance text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl">
            {intern.name}
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">{intern.role} at {siteConfig.publisherName}</p>
          <a
            href={intern.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${intern.name} on LinkedIn (opens in a new tab)`}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <FaLinkedinIn className="h-3.5 w-3.5" aria-hidden />
            LinkedIn
          </a>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-border py-6 sm:grid-cols-3">
            <Fact label="Internship" value={INTERNSHIP_DATES} />
            <Fact label="Tested on" value={intern.platform} />
            <Fact label="Test cases" value="Over 100" />
          </dl>

          <p className="mt-8 max-w-[62ch] text-pretty text-lg leading-8 text-foreground/85">{intern.summary}</p>

          <Block title={`Issues ${intern.firstName} found`}>
            <ul className="divide-y divide-border">
              {intern.issues.map((issue) => (
                <li key={issue.found} className="py-5 first:pt-0 last:pb-0">
                  <p className="font-medium leading-7 text-foreground">{issue.found}</p>
                  <p className="mt-1.5 flex gap-2.5 leading-7 text-muted-foreground">
                    <Check className="mt-[5px] h-4 w-4 shrink-0 text-primary" aria-hidden />
                    <span>
                      <span className="sr-only">Fixed: </span>
                      {issue.fix}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </Block>

          <Block title="AWS experience">
            <p className="max-w-[62ch] leading-7 text-muted-foreground">{intern.awsNote}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {intern.aws.map((service) => (
                <li
                  key={service}
                  className="rounded-full border border-border bg-card px-3 py-1 text-sm text-foreground/80"
                >
                  {service}
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Twelve weeks of testing">
            <ol className="relative">
              <DrawnRail className="absolute bottom-4 left-[15px] top-4 w-px origin-top bg-border" />
              {intern.weeks.map((week, index) => (
                <li key={week} className="relative flex items-start gap-4 py-2">
                  <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-background text-xs font-medium tabular-nums text-muted-foreground">
                    <span className="sr-only">Week </span>
                    {index + 1}
                  </span>
                  <span className="pt-1 leading-6 text-foreground/85">{week}</span>
                </li>
              ))}
            </ol>
          </Block>
        </div>
      </div>

      <nav aria-labelledby="more-interns" className="mt-24 border-t border-border pt-12">
        <h2 id="more-interns" className="text-sm font-medium text-muted-foreground">
          More interns
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {others.map((other) => (
            <li key={other.slug}>
              <Link
                href={`/team/${other.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-border p-3 pr-5 transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-muted">
                  <Image
                    src={other.photo}
                    alt=""
                    fill
                    sizes="64px"
                    style={{ objectPosition: other.photoPosition }}
                    className="object-cover grayscale transition-[filter] duration-500 group-hover:grayscale-0 motion-reduce:transition-none"
                  />
                </span>
                <span className="min-w-0">
                  <span className="block font-medium text-foreground">{other.name}</span>
                  <span className="mt-0.5 block text-sm leading-6 text-muted-foreground">{other.highlight}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-medium text-foreground">{value}</dd>
    </div>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="mb-5 text-xl font-semibold tracking-[-0.02em] text-foreground">{title}</h2>
      {children}
    </section>
  );
}
