import { Metadata } from "next";
import { notFound } from "next/navigation";

import { MotionProvider } from "@/components/motion-provider";
import Footer from "@/components/sections/footer";
import Header from "@/components/sections/header";
import { InternProfile } from "@/components/team/intern-profile";
import { INTERNS, getIntern } from "@/lib/team";
import { absoluteUrl, constructMetadata } from "@/lib/utils";

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return INTERNS.map((intern) => ({ slug: intern.slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const intern = getIntern(slug);
  if (!intern) return constructMetadata({ noindex: true });

  return constructMetadata({
    title: `${intern.name}, ${intern.role} — Buckets by ServerlessCreed`,
    description: intern.description,
    canonical: `/team/${intern.slug}`,
    image: absoluteUrl(intern.photoPath),
  });
}

export default async function InternPage({ params }: RouteProps) {
  const { slug } = await params;
  const intern = getIntern(slug);
  if (!intern) notFound();

  return (
    <MotionProvider>
      <main className="theme-scope min-h-screen overflow-x-clip">
        <Header />
        <InternProfile intern={intern} />
        <Footer />
      </main>
    </MotionProvider>
  );
}
