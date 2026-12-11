import Image from "next/image";
import Link from "next/link";
import { FaLinkedinIn } from "react-icons/fa6";

import { INTERNS, TEAM_INTRO, type Intern } from "@/lib/team";

/**
 * /team: one load sequence, in CSS (globals.css) so it paints without waiting
 * for hydration. The heading settles, then the portraits are unveiled
 * bottom-up one after another. Portraits sit in a copper tone so three
 * different photo backdrops read as one set; hover or keyboard focus brings
 * back the real colour.
 */
export function TeamGrid() {
  return (
    <>
      <div className="hero-rise max-w-2xl">
        <h1 className="text-balance text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl md:text-6xl">
          Meet our interns
        </h1>
        <p className="mt-6 text-pretty text-lg leading-8 text-muted-foreground">{TEAM_INTRO}</p>
      </div>

      <ul className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
        {INTERNS.map((intern, index) => (
          <li key={intern.slug}>
            <InternCard intern={intern} delay={0.3 + index * 0.14} />
          </li>
        ))}
      </ul>
    </>
  );
}

function InternCard({ intern, delay }: { intern: Intern; delay: number }) {
  return (
    <div className="relative">
      <Link
        href={`/team/${intern.slug}`}
        className="group block rounded-[1.5rem] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      >
        <div
          className="team-unveil relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-muted"
          style={{ animationDelay: `${delay}s` }}
        >
          <Image
            src={intern.photo}
            alt={`Portrait of ${intern.name}`}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 352px, (min-width: 640px) 45vw, 92vw"
            style={{ objectPosition: intern.photoPosition }}
            className="object-cover grayscale transition-[filter,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] group-hover:grayscale-0 group-focus-visible:scale-[1.03] group-focus-visible:grayscale-0 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-primary opacity-40 mix-blend-color transition-opacity duration-700 group-hover:opacity-0 group-focus-visible:opacity-0 motion-reduce:transition-none"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[1.5rem] ring-1 ring-inset ring-black/5 dark:ring-white/10"
          />
        </div>

        <div className="team-fade mt-6" style={{ animationDelay: `${delay + 0.45}s` }}>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">{intern.name}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{intern.role}</p>
          <p className="mt-4 text-pretty text-[15px] leading-7 text-foreground/80">{intern.highlight}</p>
          <span className="mt-4 block w-fit text-sm font-medium leading-5 text-primary underline decoration-primary/30 underline-offset-4 transition-colors group-hover:decoration-primary">
            {`See ${intern.firstName}'s work`}
          </span>
        </div>
      </Link>
      {/* A sibling of the profile link (links cannot nest), aligned with
          its last line. */}
      <a
        href={intern.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${intern.name} on LinkedIn (opens in a new tab)`}
        className="team-fade absolute bottom-0 right-0 inline-flex items-center gap-1.5 rounded-md text-sm leading-5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        style={{ animationDelay: `${delay + 0.45}s` }}
      >
        <FaLinkedinIn className="h-3.5 w-3.5" aria-hidden />
        LinkedIn
      </a>
    </div>
  );
}
