import { constructMetadata } from "@/lib/utils";
import { Metadata } from "next";

export const metadata: Metadata = constructMetadata({
  title: "S3-Compatible Storage Client for R2, B2, Wasabi & MinIO — Buckets",
  description:
    "Buckets is a desktop client for S3-compatible storage on Mac, Windows and Linux, with presets for Cloudflare R2, Backblaze B2, Wasabi, DigitalOcean Spaces, Hetzner, MinIO, Ceph and more, and each provider's supported S3 features shown. 14-day free trial.",
  canonical: "/s3-compatible",
});

export default function S3CompatibleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
