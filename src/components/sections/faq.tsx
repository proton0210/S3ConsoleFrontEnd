import Section from "@/components/section";
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from "@/components/liquid-glass/glass-accordion";
import { siteConfig } from "@/lib/config";

export default function FAQ() {
  return (
    <Section title="FAQ" subtitle="Questions, answered">
      <div className="mx-auto mt-6 md:max-w-3xl">
        {/* Liquid Glass tiles (WebGL2; plain tiles without it). */}
        <GlassAccordion variant="tiles" className="w-full">
          {siteConfig.faqs.map((faq) => (
            <GlassAccordionItem key={faq.question} value={faq.question}>
              <GlassAccordionTrigger>{faq.question}</GlassAccordionTrigger>
              <GlassAccordionContent>{faq.answer}</GlassAccordionContent>
            </GlassAccordionItem>
          ))}
        </GlassAccordion>
      </div>
      <p className="mt-10 text-center text-sm text-muted-foreground">
        Still have questions?{" "}
        <a
          href={`mailto:${siteConfig.links.email}`}
          className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-primary"
        >
          Email the team
        </a>
        .
      </p>
    </Section>
  );
}
