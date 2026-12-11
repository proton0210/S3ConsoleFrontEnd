import { Metadata } from "next";

import Footer from "@/components/sections/footer";
import Header from "@/components/sections/header";
import { TeamGrid } from "@/components/team/team-grid";
import { TEAM_DESCRIPTION } from "@/lib/team";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Meet our interns — Buckets by ServerlessCreed",
  description: TEAM_DESCRIPTION,
  canonical: "/team",
});

export default function TeamPage() {
  return (
    <main className="theme-scope min-h-screen overflow-x-clip">
      <Header />
      <section className="mx-auto max-w-6xl px-5 pb-28 pt-14 sm:px-10 md:pt-24">
        <TeamGrid />
      </section>
      <Footer />
    </main>
  );
}
