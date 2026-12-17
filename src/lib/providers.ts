/**
 * Storage providers the website names, and what each one supports.
 *
 * Capability data comes from the desktop app's own provider registry through
 * src/content/providers.generated.json (scripts/sync-providers.mjs), so every
 * status here is the one the app shows when you pick that preset. Statuses
 * record what each provider documents, with sources; they are not results of
 * our own tests, except where NIGHTLY_TESTED says so.
 *
 * Copy rules: docs/MARKETING_CLAIMS_AND_VALIDATION.md, "Storage providers".
 */
import data from "@/content/providers.generated.json";

export type CapabilityStatus = "supported" | "partial" | "unsupported" | "unknown";
export type ProviderKind = "hosted" | "self-hosted";

export interface CapabilityEntry {
  status: CapabilityStatus;
  note?: string;
}

interface GeneratedProvider {
  id: string;
  label: string;
  kind: string;
  input: string;
  field: string | null;
  regionField: string | null;
  documentationUrl: string;
  sources: string[];
  guidance: string[];
  limitations: string[];
  matrix: Record<string, CapabilityEntry>;
}

export interface Provider {
  id: string;
  /** Short display name, e.g. "Cloudflare R2". */
  name: string;
  /** The preset's full label in the app. */
  appLabel: string;
  kind: ProviderKind;
  /** What the preset asks for besides the keys. */
  youEnter: string;
  documentationUrl: string;
  sources: string[];
  guidance: string[];
  limitations: string[];
  matrix: Record<string, CapabilityEntry>;
  /** Extra line for the provider card, e.g. R2's jurisdiction presets. */
  extra?: string;
}

const generated = data as unknown as {
  desktopVersion: string;
  capabilities: string[];
  awsOnlyCapabilities: string[];
  providers: GeneratedProvider[];
};

export const DESKTOP_VERSION = generated.desktopVersion;
export const CAPABILITIES = generated.capabilities;

/*
 * The providers the website names, in display order. This is the owner's list
 * (11 Dec 2026). The app also has a Google Cloud Storage (XML API) preset; it
 * is left off the website because it has not been tested against a live
 * bucket. R2's EU and FedRAMP jurisdiction presets are folded into R2.
 */
export const HOSTED_IDS = [
  "cloudflare-r2",
  "backblaze-b2",
  "wasabi",
  "digitalocean-spaces",
  "hetzner",
  "scaleway",
  "ovhcloud",
  "akamai-linode",
  "oracle-oci",
  "idrive-e2",
  "tigris",
  "storj",
  "supabase",
] as const;

export const SELF_HOSTED_IDS = ["minio", "garage", "ceph-rgw", "seaweedfs", "rustfs"] as const;

/**
 * Self-hosted servers the desktop compatibility suite runs against every night
 * (s3Console test/compat/docker-compose.yml, .github/workflows/s3-compat.yml).
 * No hosted provider is in that suite: never say a hosted provider is "tested".
 */
export const NIGHTLY_TESTED: readonly string[] = ["minio", "garage", "seaweedfs"];

const SHORT_NAMES: Record<string, string> = {
  "cloudflare-r2": "Cloudflare R2",
  "backblaze-b2": "Backblaze B2",
  wasabi: "Wasabi",
  "digitalocean-spaces": "DigitalOcean Spaces",
  hetzner: "Hetzner",
  scaleway: "Scaleway",
  ovhcloud: "OVHcloud",
  "akamai-linode": "Akamai / Linode",
  "oracle-oci": "Oracle Cloud",
  "idrive-e2": "IDrive e2",
  tigris: "Tigris",
  storj: "Storj",
  supabase: "Supabase",
  minio: "MinIO",
  garage: "Garage",
  "ceph-rgw": "Ceph",
  seaweedfs: "SeaweedFS",
  rustfs: "RustFS",
};

const EXTRA: Record<string, string> = {
  "cloudflare-r2": "Separate presets for the EU and FedRAMP jurisdictions.",
};

function youEnter(p: GeneratedProvider): string {
  switch (p.input) {
    case "none":
      return "Just your keys: the endpoint is fixed";
    case "namespace":
    case "project-ref": {
      // "Project region" reads as "project region" mid-sentence; acronyms (OCI) stay.
      const second = p.regionField?.replace(/^([A-Z])(?=[a-z])/, (c) => c.toLowerCase());
      return [p.field, second].filter(Boolean).join(" and ");
    }
    default:
      return p.field ?? "Your endpoint";
  }
}

function toProvider(id: string): Provider {
  const p = generated.providers.find((x) => x.id === id);
  if (!p) throw new Error(`Provider ${id} is not in providers.generated.json; run scripts/sync-providers.mjs`);
  if (p.kind !== "hosted" && p.kind !== "self-hosted") throw new Error(`Unexpected kind for ${id}: ${p.kind}`);
  return {
    id,
    name: SHORT_NAMES[id] ?? p.label,
    appLabel: p.label,
    kind: p.kind,
    youEnter: youEnter(p),
    documentationUrl: p.documentationUrl,
    sources: p.sources,
    guidance: p.guidance,
    limitations: p.limitations,
    matrix: p.matrix,
    extra: EXTRA[id],
  };
}

/** "A, B and C" */
export function joinNames(names: readonly string[]): string {
  return names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

export const HOSTED_PROVIDERS: Provider[] = HOSTED_IDS.map(toProvider);
export const SELF_HOSTED_PROVIDERS: Provider[] = SELF_HOSTED_IDS.map(toProvider);
export const COMPATIBLE_PROVIDERS: Provider[] = [...HOSTED_PROVIDERS, ...SELF_HOSTED_PROVIDERS];

export const NIGHTLY_TESTED_NAMES = NIGHTLY_TESTED.map((id) => SHORT_NAMES[id] ?? id);

/** Names to lead with wherever space is short (hero, metadata). */
export const FEATURED_IDS = ["cloudflare-r2", "backblaze-b2", "wasabi", "minio"] as const;
export const FEATURED_NAMES = FEATURED_IDS.map((id) => SHORT_NAMES[id]);
/** How many named compatible providers the short lists leave out. */
export const MORE_COUNT = COMPATIBLE_PROVIDERS.length - FEATURED_IDS.length;

export const CAPABILITY_LABELS: Record<string, string> = {
  versioning: "Versioning",
  objectLock: "Object Lock",
  lifecycle: "Lifecycle rules",
  cors: "CORS",
  bucketPolicy: "Bucket policy",
  acl: "ACLs",
  tagging: "Object tagging",
  website: "Static website",
  storageClasses: "Storage classes",
  presignedUrls: "Presigned URLs",
  multipart: "Multipart upload",
  flexibleChecksums: "Flexible checksums",
};

export const STATUS_LABELS: Record<CapabilityStatus, string> = {
  supported: "Supported",
  partial: "Partial",
  unsupported: "Not supported",
  unknown: "Untested",
};

/** What a status means in the app, for legends. */
export const STATUS_MEANING: Record<CapabilityStatus, string> = {
  supported: "The provider documents it and Buckets shows it.",
  partial: "Documented with limits; the note says which.",
  unsupported: "The provider documents it as missing. Buckets hides it and says why.",
  unknown: "The provider does not document it. It stays available, marked Untested.",
};

/**
 * Work that uses only standard S3 calls. Each line is backed by the desktop
 * user guide (11-advanced-features.md "S3-Compatible Connections",
 * 03-object-management.md "Edit in place") or by the MCP gateway's handling of
 * compatible endpoints. That is evidence from code and documentation, not from
 * tests on every provider, so never present this list as "works on every
 * connection": say what it is built on and where it is tested (EVERYWHERE_NOTE).
 */
export const EVERYWHERE = [
  "Browse, upload, download and preview",
  "Edit in place, with a conflict check before each save",
  "Finder drives, and Explorer drives with the direct Windows installer",
  "Presigned links, where the provider supports them",
  "AI agent access over MCP, with your approval",
  "Time Travel, on providers with versioning",
];

/** The honest scope of the list above; show it wherever the list is shown. */
export const EVERYWHERE_NOTE = `Tested every night on ${joinNames(NIGHTLY_TESTED_NAMES)}. On other providers this follows the provider's own S3 support, so try what you rely on during the trial.`;

/**
 * Surfaces that depend on AWS services and are switched off for every
 * S3-compatible connection (desktop AWS_ONLY_CAPABILITIES and the user guide's
 * list of AWS-only surfaces).
 */
export const AWS_ONLY = [
  "IAM Identity Center (SSO) sign-in",
  "Cost Explorer and money-leak reports",
  "CloudFront",
  "Lambda",
  "Athena",
  "S3 Inventory, CloudWatch metrics, replication and event notifications",
  "IAM policies and Block Public Access",
];

export const TRADEMARK_NOTE =
  "Provider names are trademarks of their owners. Buckets is an independent product, not affiliated with or endorsed by any of them.";
