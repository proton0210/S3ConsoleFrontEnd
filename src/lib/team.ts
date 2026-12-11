import type { StaticImageData } from "next/image";

import aditiPhoto from "../../public/aditi.jpg";
import anshulPhoto from "../../public/anshul.png";
import karthikPhoto from "../../public/karthik.jpeg";

/**
 * Interns on the Buckets QA & Technical Writing Program, 2 Sep – 30 Nov 2026.
 * The content mirrors their internship completion letters. Every issue listed
 * here shipped as a fix by v2.9.8.
 */
export type Intern = {
  slug: string;
  name: string;
  firstName: string;
  photo: StaticImageData;
  /** Public path, used for social previews. */
  photoPath: string;
  /** CSS object-position that keeps the face in a 4:5 crop. */
  photoPosition: string;
  role: string;
  platform: "Windows" | "macOS";
  linkedin: string;
  /** Meta description for the profile page (under 160 characters). */
  description: string;
  /** One line for the team grid. */
  highlight: string;
  summary: string;
  issues: { found: string; fix: string }[];
  awsNote: string;
  aws: string[];
  /** What each of the twelve weeks covered, in order. */
  weeks: string[];
};

export const INTERNSHIP_DATES = "2 Sep – 30 Nov 2026";

export const TEAM_INTRO =
  "From September to November 2026, three interns tested Buckets against live AWS environments. Together they executed over 300 test cases, and many of the issues they identified are fixed in the version you can download today.";

export const TEAM_DESCRIPTION =
  "Meet the interns who tested Buckets against live AWS environments in 2026: the issues they found, the AWS services they worked with, and what they tested.";

export const INTERNS: Intern[] = [
  {
    slug: "aditi-dange",
    name: "Aditi Dange",
    firstName: "Aditi",
    photo: aditiPhoto,
    photoPath: "/aditi.jpg",
    photoPosition: "50% 18%",
    role: "QA & Technical Writing Intern",
    platform: "Windows",
    linkedin: "https://www.linkedin.com/in/aditi-dange-1a8585369",
    description:
      "Aditi Dange tested Buckets against live AWS environments for twelve weeks, covering S3 security, CloudFront, S3 Vectors and Amazon Bedrock.",
    highlight: "Identified a bucket policy template that silently granted public write access.",
    summary:
      "Aditi spent twelve weeks testing Buckets against live AWS environments, from bucket security and CloudFront to the newest AI capabilities in S3. Her bug reports were clear and well documented, and several led directly to fixes in the product.",
    issues: [
      {
        found: "A bucket policy template silently granted public write access.",
        fix: "Templates no longer grant public writes, and Buckets warns before any public policy is saved.",
      },
      {
        found: "Windows paths lost their backslashes in the built-in AWS CLI.",
        fix: "Commands on Windows now keep paths exactly as typed.",
      },
      {
        found: "Event triggers pointing at a deleted Lambda function were not flagged.",
        fix: "Buckets now checks each target and marks orphaned triggers.",
      },
    ],
    awsNote:
      "She created least-privilege IAM users to test permission-denied scenarios, and verified every result independently with the AWS CLI.",
    aws: [
      "Amazon S3",
      "Amazon CloudFront",
      "AWS Lambda",
      "S3 Express One Zone",
      "S3 Multi-Region Access Points",
      "S3 Access Grants",
      "Amazon S3 Vectors",
      "Amazon Bedrock",
      "AWS IAM",
      "AWS IAM Identity Center",
      "AWS CLI",
    ],
    weeks: [
      "Bucket creation and protection settings",
      "Private sites and CloudFront invalidation",
      "Drop Zones and upload requests",
      "CloudFront signed access and edge functions",
      "Encrypted vaults and recovery",
      "S3 event pipelines",
      "Pipeline templates and rollback",
      "S3 Express, Multi-Region Access Points and Access Grants",
      "S3 Vectors and Bedrock similarity search",
      "Bedrock Knowledge Bases",
      "Virtual Drive, local proxy and SFTP",
      "Packaged AWS CLI and credential safety",
    ],
  },
  {
    slug: "anshul-vaibhav",
    name: "Anshul Vaibhav",
    firstName: "Anshul",
    photo: anshulPhoto,
    photoPath: "/anshul.png",
    photoPosition: "50% 30%",
    role: "QA & Technical Writing Intern",
    platform: "macOS",
    linkedin: "https://www.linkedin.com/in/anshul-vaibhav-780aba293",
    description:
      "Anshul Vaibhav tested Buckets on macOS for twelve weeks, covering large buckets, sync, S3-compatible storage, Athena, Iceberg and cost reporting.",
    highlight: "Identified stale file sizes in the object list after files changed in S3.",
    summary:
      "Anshul spent twelve weeks testing Buckets on macOS against live AWS environments and S3-compatible storage, covering large buckets, sync, analytics and cost. He documented every finding with clear evidence, and his reports led to several fixes.",
    issues: [
      {
        found: "The object list kept showing an old size after a file changed in S3.",
        fix: "The list now updates as soon as Buckets sees the new version of the file.",
      },
      {
        found: "Replication rules failed to save, and saving could drop existing settings.",
        fix: "Rules now save correctly and keep every setting that was already there.",
      },
      {
        found: "On S3-compatible storage, uploads failed because AWS-only encryption was enabled by default.",
        fix: "Compatible connections now use the storage provider's own default.",
      },
    ],
    awsNote:
      "He paid close attention to how analytics queries are billed, and used AWS cost tools to trace where S3 spend comes from.",
    aws: [
      "Amazon S3",
      "S3 Replication",
      "S3 Intelligent-Tiering",
      "S3 Object Lock",
      "S3 Inventory",
      "S3-compatible storage",
      "AWS Glue",
      "Amazon Athena",
      "Amazon S3 Tables",
      "Apache Iceberg",
      "AWS Lambda",
      "AWS IAM",
      "AWS Cost Explorer",
      "Amazon CloudWatch",
      "AWS Budgets",
    ],
    weeks: [
      "Navigation, pagination and search in large buckets",
      "Upload from URL",
      "Metadata, tags and bulk edits",
      "Copying and moving between buckets",
      "S3-compatible storage providers",
      "Folder Sync and Desktop Folder Bridge",
      "Scheduled sync and automation",
      "S3 Select",
      "Glue, Athena and S3 Tables",
      "Iceberg time travel and maintenance",
      "Private content search and S3 Inventory",
      "Cost Explorer, metrics and budgets",
    ],
  },
  {
    slug: "karthik",
    name: "Karthik",
    firstName: "Karthik",
    photo: karthikPhoto,
    photoPath: "/karthik.jpeg",
    photoPosition: "50% 22%",
    role: "QA & Technical Writing Intern",
    platform: "Windows",
    linkedin: "https://www.linkedin.com/in/karthik-280b84331",
    description:
      "Karthik tested Buckets on Windows for twelve weeks, covering S3 versioning, lifecycle rules, access control, recovery and infrastructure-as-code export.",
    highlight: "Identified lifecycle rules failing for buckets in a different AWS Region.",
    summary:
      "Karthik spent twelve weeks testing Buckets on Windows against live AWS environments, with a focus on safety and recovery: versioning, lifecycle rules, access control and undo. He was thorough and dependable, and several of his reports led directly to fixes in the product.",
    issues: [
      {
        found: "Lifecycle rules and storage metrics failed for buckets in a different AWS Region.",
        fix: "Requests now follow S3 to the bucket's own Region.",
      },
      {
        found: "Creating a bucket with a name that already existed silently modified the existing bucket.",
        fix: "Buckets now checks first and refuses to change a bucket that already exists.",
      },
      {
        found: "A change to versioning status only appeared after a second attempt.",
        fix: "Buckets now waits for S3 to confirm the change before showing it.",
      },
    ],
    awsNote:
      "He understands how S3 routes requests across Regions, and can diagnose exactly why an IAM permission was denied.",
    aws: [
      "Amazon S3",
      "S3 Versioning",
      "S3 Lifecycle",
      "S3 Block Public Access",
      "Presigned URLs",
      "Bucket policies and ACLs",
      "CORS",
      "AWS IAM",
      "Amazon CloudWatch",
      "S3 Storage Lens",
      "Amazon Athena",
      "AWS CloudFormation",
      "AWS CDK",
      "Terraform",
    ],
    weeks: [
      "Sign-in, profiles and workspaces",
      "Upload, preview and download",
      "Presigned sharing and S3 URIs",
      "ACLs, Block Public Access and CORS",
      "Production guardrails",
      "IAM diagnostics",
      "Security scans and public-object alerts",
      "Versioning and object history",
      "Time Travel and undo",
      "Lifecycle rules and cleanup",
      "Audit trail and infrastructure-as-code export",
      "Production hardening",
    ],
  },
];

export function getIntern(slug: string): Intern | undefined {
  return INTERNS.find((intern) => intern.slug === slug);
}
