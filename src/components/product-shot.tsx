import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * Real Buckets app screenshots live in /public/product as a light and a
 * dark pair. They were captured at 2x from the desktop app (v2.7.41) running
 * in its E2E mock mode with sample data, so no real AWS accounts, keys or
 * customer objects appear. The site's theme decides which one is visible, so
 * the product always matches the page around it.
 *
 * The shots after "operate" (transfers … essentials) show features from the
 * next release. They were captured on 14 Oct 2026 at 2x from the
 * next-release renderer build in its E2E mock mode with the Northstar sample
 * data, so they too contain no real accounts, keys or customer objects.
 *
 * All 28 pairs were captured again on 13 Dec 2026 from the current app with
 * its Liquid Glass look ("Light glass" setting), same sample data, 2x. Sizes
 * are unchanged except profiles and palette. The capture scripts are in
 * "Claude outputs/site-shots-2026-12-13/new/capture".
 *
 * "crosstransfer" was added on 18 Dec 2026 with the same harness, build
 * (13 Dec renderer; the transfer dialog last changed on 25 Oct) and sample
 * data. Its preflight lines use the texts crossProfileTransferService writes.
 */
export const PRODUCT_SHOTS = {
  workspace: {
    w: 3200,
    h: 2000,
    alt: "Buckets desktop app with three AWS account tabs open, browsing an S3 bucket with the object inspector showing S3 URI, HTTPS URL and ARN",
  },
  profiles: {
    w: 560,
    h: 1540,
    alt: "Buckets profile switcher listing saved AWS SSO, CLI and access key accounts",
  },
  palette: {
    w: 1360,
    h: 1148,
    alt: "Buckets command palette listing the Home, Browse, Operate, Build and CloudFront workspaces, documentation and a recent object",
  },
  search: {
    w: 1000,
    h: 804,
    alt: "Buckets search returning six matching objects across four S3 buckets",
  },
  searchall: {
    w: 3200,
    h: 2000,
    alt: "Buckets searching every S3 bucket at once from the top bar",
  },
  timetravel: {
    w: 2048,
    h: 1664,
    alt: "Buckets Time Travel showing an S3 bucket as it was at an earlier point, with restore options",
  },
  dropzones: {
    w: 2296,
    h: 1664,
    alt: "Buckets Drop Zone form with destination prefix, expiry, size limit and allowed file types",
  },
  "dropzones-card": {
    w: 1240,
    h: 520,
    alt: "Buckets Drop Zone form with name, destination prefix and expiry",
  },
  inspector: {
    w: 848,
    h: 1722,
    alt: "Buckets object inspector with S3 URI, HTTPS URL, ARN, presign, tags and permissions",
  },
  home: {
    w: 3200,
    h: 2000,
    alt: "Buckets Command Center with quick actions for browsing, uploading, security and Athena",
  },
  operate: {
    w: 3200,
    h: 2000,
    alt: "Buckets Operate workspace for recovery, transfer tuning, CloudFront delivery and team handoffs",
  },
  // Next-release shots (captured 14 Oct 2026, see the note above).
  transfers: {
    w: 1024,
    h: 2300,
    alt: "Buckets Transfers panel with an 8.8 GB video upload in progress, a 5.6 GB ZIP download of 1,284 objects, a Glacier restore request, a failed upload with an AccessDenied error, a paused folder move and a checksum-verified download",
  },
  crosstransfer: {
    w: 2048,
    h: 1664,
    alt: "Buckets bucket and cross-profile transfer dialog after its preflight: six passed checks for the source and destination AWS accounts, bucket access and a sample read, the selected route Direct inside AWS, a cross-account note, and the Review cost and start button",
  },
  foldermove: {
    w: 1344,
    h: 1716,
    alt: "Buckets folder move review for 3,412 objects (48.6 GB) with request counts, an estimated request cost of $0.02, versioning and existing-key warnings, and example key changes",
  },
  continuous: {
    w: 3200,
    h: 2000,
    alt: "Buckets object list in continuous mode on a 48,210-object prefix served from the Local Index, filtered by size, with 1,000 objects loaded and a Load all prompt that needs 0 LIST requests",
  },
  searchbadge: {
    w: 680,
    h: 862,
    alt: "Buckets in-bucket search for q3 answered by the Local Index with 0 LIST requests, reporting six matching objects",
  },
  authdoctor: {
    w: 1536,
    h: 1664,
    alt: "Buckets Auth Doctor report for an IAM Identity Center session, with passing credential, SSO token and network checks and a warning that the SSO client registration expires in 9 hours",
  },
  compatible: {
    w: 1536,
    h: 1664,
    alt: "Buckets S3-compatible connection dialog with the MinIO preset selected, the endpoint filled in and its compatibility preview",
  },
  "compatible-matrix": {
    w: 1356,
    h: 1502,
    alt: "Buckets compatibility preview for MinIO listing which S3 features are supported, hidden or untested, with notes for each",
  },
  moneyleaks: {
    w: 3200,
    h: 2000,
    alt: "Buckets Money leaks report showing at least $22.31 a month in estimated savings and $27.90 a month of cost at risk, with findings for noncurrent versions, public egress and old Standard data",
  },
  "moneyleaks-fix": {
    w: 1536,
    h: 1664,
    alt: "Buckets lifecycle fix review adding a rule that expires noncurrent versions after 30 days, shown as an exact diff that keeps the two existing rules",
  },
  mcp: {
    w: 3200,
    h: 2000,
    alt: "Buckets AI agent access (MCP) settings with the local gateway on and two agents connected, one profile exposed read-write with approval and another read-only, each with a bucket and prefix allowlist",
  },
  "mcp-activity": {
    w: 3200,
    h: 2000,
    alt: "Buckets AI agent access setup command for Claude Code, the list of tools agents can call and recent agent activity with allowed, approved and blocked calls",
  },
  "mcp-approval": {
    w: 1344,
    h: 2020,
    alt: "Buckets approval prompt for a Claude Code request to overwrite a Markdown object, with object details, a versioning warning, a content preview, the estimated AWS cost and Approve and Deny buttons",
  },
  annotations: {
    w: 848,
    h: 1722,
    alt: "Buckets object inspector with tags, two S3 Annotations including an expanded JSON mediainfo annotation, and CloudFront URLs for the object",
  },
  "annotations-window": {
    w: 3200,
    h: 2000,
    alt: "Buckets desktop app browsing an S3 bucket with the object inspector showing a JSON S3 Annotation on a video file",
  },
  planadvisor: {
    w: 1536,
    h: 1664,
    alt: "Buckets CloudFront flat-rate plan advisor comparing 30 days of requests and data transfer with the Free, Pro, Business and Premium plans and an estimated pay-as-you-go bill",
  },
  sitedoctor: {
    w: 1536,
    h: 1660,
    alt: "Buckets S3 site doctor listing CloudFront and S3 website issues such as anonymous origin access, a missing default root object and plain HTTP, each with a Review fix button",
  },
  essentials: {
    w: 1280,
    h: 1088,
    alt: "Buckets first-run picker asking what you use S3 for, with Files & sharing and Websites & CDN selected",
  },
} as const;

export type ProductShotName = keyof typeof PRODUCT_SHOTS;

export function ProductShot({
  name,
  className,
  imgClassName,
  priority,
  sizes = "(max-width: 768px) 100vw, 1200px",
  decorative = false,
  themed = true,
}: {
  name: ProductShotName;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  /** Purely visual copy (e.g. a dimmed backdrop): hide it from screen readers. */
  decorative?: boolean;
  /** Pages without .theme-scope never show dark, so skip the dark image there. */
  themed?: boolean;
}) {
  const shot = PRODUCT_SHOTS[name];
  const common = {
    width: shot.w,
    height: shot.h,
    sizes,
    quality: 90,
  };
  const alt = decorative ? "" : shot.alt;
  return (
    <div className={cn("relative", className)} aria-hidden={decorative || undefined}>
      <Image
        {...common}
        priority={priority}
        alt={alt}
        src={`/product/${name}-light.webp`}
        className={cn("block h-auto w-full", themed && "dark:hidden", imgClassName)}
      />
      {themed && (
        // Never preload the dark twin: lazy + display:none means it is only
        // fetched when the dark theme is actually showing.
        <Image
          {...common}
          alt={alt}
          src={`/product/${name}-dark.webp`}
          className={cn("hidden h-auto w-full dark:block", imgClassName)}
        />
      )}
    </div>
  );
}
