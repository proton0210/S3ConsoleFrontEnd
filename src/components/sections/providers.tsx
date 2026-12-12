"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Cloud, EyeOff, Plug, Server } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import Section from "@/components/section";
import { ProductShot } from "@/components/product-shot";
import { EASE_OUT } from "@/lib/motion";
import {
  EVERYWHERE,
  EVERYWHERE_NOTE,
  FEATURED_NAMES,
  HOSTED_PROVIDERS,
  MORE_COUNT,
  joinNames,
  NIGHTLY_TESTED_NAMES,
  SELF_HOSTED_PROVIDERS,
  TRADEMARK_NOTE,
  type Provider,
} from "@/lib/providers";

/* ------------------------------------------------------------------ */
/* Which storage Buckets connects to. Provider names are plain text,   */
/* never logos. Each chip opens that provider's entry on the           */
/* /s3-compatible page. Copy rules: docs/MARKETING_CLAIMS_AND_          */
/* VALIDATION.md, "Storage providers".                                 */
/* ------------------------------------------------------------------ */

const chip =
  "inline-flex min-h-9 items-center rounded-full border border-border bg-background/70 px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-primary/[0.05]";

function Group({
  icon,
  label,
  note,
  children,
  index,
}: {
  icon: ReactNode;
  label: string;
  note?: string;
  children: ReactNode;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: EASE_OUT }}
    >
      <h3 className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-semibold text-foreground">
        <span className="text-primary">{icon}</span>
        {label}
        {note && (
          <span className="basis-full pl-6 font-normal text-muted-foreground sm:basis-auto sm:pl-0">
            <span className="hidden sm:inline">· </span>
            {note}
          </span>
        )}
      </h3>
      <ul className="mt-3 flex flex-wrap gap-2">{children}</ul>
    </motion.div>
  );
}

function ProviderChips({ providers }: { providers: Provider[] }) {
  return (
    <>
      {providers.map((p) => (
        <li key={p.id}>
          <Link href={`/s3-compatible#${p.id}`} className={chip}>
            {p.name}
          </Link>
        </li>
      ))}
    </>
  );
}

const POINTS = [
  {
    icon: Check,
    title: "Everyday work, on standard S3 calls",
    body: (
      <>
        <ul className="mt-2 space-y-1.5">
          {EVERYWHERE.map((line) => (
            <li key={line} className="flex items-start gap-2">
              <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-5 text-muted-foreground/90">{EVERYWHERE_NOTE}</p>
      </>
    ),
  },
  {
    icon: EyeOff,
    title: "Gaps shown, not hit",
    body: (
      <p className="mt-2">
        Each preset carries what the provider documents, with links to its own pages. Bucket settings it lacks are
        hidden with the reason instead of failing on you. Anything it does not document stays available, marked
        Untested.
      </p>
    ),
  },
  {
    icon: Server,
    title: "Made for self-hosting",
    body: (
      <p className="mt-2">
        Path-style addressing, and your own CA certificate trusted for one endpoint only.{" "}
        {joinNames(NIGHTLY_TESTED_NAMES)} run in the app&apos;s nightly compatibility tests.
      </p>
    ),
  },
];

export default function Providers() {
  return (
    <Section
      id="providers"
      title="Providers"
      subtitle={
        <>
          Amazon S3, and any <span className="whitespace-nowrap">S3-compatible</span> storage
        </>
      }
      description={`Presets for ${FEATURED_NAMES.join(", ")} and ${MORE_COUNT} more. Pick yours, enter an account ID, region or server address, and Buckets builds the endpoint and tests it before you connect.`}
    >
      <div className="mt-4 grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="space-y-7">
          <Group index={0} icon={<Cloud className="h-4 w-4" />} label="Amazon S3" note="IAM Identity Center, CLI profiles or access keys">
            <li>
              <Link href="/aws-s3-client" className={chip}>
                Amazon S3
              </Link>
            </li>
          </Group>
          <Group
            index={1}
            icon={<Cloud className="h-4 w-4" />}
            label="Hosted S3-compatible storage"
            note={`${HOSTED_PROVIDERS.length} presets`}
          >
            <ProviderChips providers={HOSTED_PROVIDERS} />
          </Group>
          <Group
            index={2}
            icon={<Server className="h-4 w-4" />}
            label="Self-hosted servers"
            note={`${SELF_HOSTED_PROVIDERS.length} presets`}
          >
            <ProviderChips providers={SELF_HOSTED_PROVIDERS} />
          </Group>
          <Group index={3} icon={<Plug className="h-4 w-4" />} label="Anything else">
            <li>
              <Link href="/s3-compatible#custom" className={chip}>
                Any S3-compatible endpoint
              </Link>
            </li>
          </Group>
        </div>

        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="mx-auto w-full max-w-[520px]"
        >
          <div className="surface shadow-frame relative h-[440px] overflow-hidden rounded-2xl [mask-image:linear-gradient(to_bottom,black_80%,transparent)] sm:h-[520px]">
            <ProductShot name="compatible" sizes="(max-width: 1024px) 90vw, 520px" />
          </div>
          <figcaption className="mt-3 text-center text-sm text-muted-foreground">
            Connecting a self-hosted MinIO server (sample data).
          </figcaption>
        </motion.figure>
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {POINTS.map(({ icon: Icon, title, body }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: EASE_OUT }}
            className="surface rounded-2xl p-6 text-sm leading-6 text-muted-foreground"
          >
            <Icon className="h-5 w-5 text-primary" aria-hidden />
            <h3 className="mt-4 text-base font-semibold text-foreground">{title}</h3>
            {body}
          </motion.div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center gap-3 text-center">
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
          A few tools are built on AWS services and need an AWS connection: IAM Identity Center sign-in, Cost
          Explorer, CloudFront, Lambda and Athena.
        </p>
        <Link href="/s3-compatible" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
          See what each provider supports
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
        <p className="max-w-3xl text-xs text-muted-foreground/80">{TRADEMARK_NOTE}</p>
      </div>
    </Section>
  );
}
