import type { Metadata } from "next";
import LegalDocPage from "@/components/legal/LegalDocPage";

export const metadata: Metadata = {
  title: "IT and Security Review Summary",
  description:
    "Who publishes Buckets, how each build is signed, what the desktop app connects to and stores, and what it does not have yet. A one-page summary for IT and security reviewers.",
  alternates: { canonical: "/trust/it-review" },
};

export default function ItReviewPage() {
  return <LegalDocPage filename="it-review.md" />;
}
