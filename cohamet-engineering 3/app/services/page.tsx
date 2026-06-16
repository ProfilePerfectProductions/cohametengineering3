import type { Metadata } from "next";
import { Wrench, GitBranch, Settings, Boxes, RotateCw, FoldVertical, Flame, Scissors, Tag, Lock } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { servicesProductJsonLd } from "@/lib/jsonld";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Comprehensive precision machining: drilling, milling, threading, turning, welding, cutting, component marking and access control solutions.",
  alternates: { canonical: "/services" },
};

const icons = [Wrench, GitBranch, Settings, Boxes, RotateCw, FoldVertical, Flame, Scissors, Tag];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Comprehensive Precision Machining Solutions"
        subtitle="A full range of engineering services, delivered to OEM specification under one ISO 9001:2015 certified roof."
        current="Services"
      >
        <Button href="/contact">Get a Quote</Button>
      </PageHero>

      <section className="py-20">
        <Container>
          <ScrollReveal>
            <SectionHeading eyebrow="Capabilities" title="Engineering services" />
          </ScrollReveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.services.map((s, i) => {
              const Icon = icons[i % icons.length];
              return (
                <ScrollReveal key={s.title} delay={(i % 3) * 0.06}>
                  <Card className="h-full">
                    <Icon className="h-8 w-8 text-gold-bright" />
                    <h3 className="mt-4 font-display text-lg font-bold text-ink">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slatebody">{s.body}</p>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container>
          <ScrollReveal>
            <SectionHeading center eyebrow="How we work" title="Our process" />
          </ScrollReveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {siteConfig.process.map((p, i) => (
              <ScrollReveal key={p.step} delay={i * 0.08}>
                <div className="relative h-full rounded-xl border border-hairline bg-white p-6">
                  <span className="tolerance text-3xl font-extrabold text-gold-soft">{p.step}</span>
                  <h3 className="mt-3 font-display text-lg font-bold text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slatebody">{p.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="access-control" className="py-20">
        <Container>
          <div className="grid items-center gap-10 rounded-2xl border border-hairline bg-white p-8 shadow-card lg:grid-cols-2 lg:p-12">
            <div>
              <Lock className="h-9 w-9 text-gold-bright" />
              <SectionHeading eyebrow="Beyond machining" title="Access Control Solutions" intro="We supply and support turnstiles and access control hardware, engineered and maintained to the same precision standards as our machining work." />
            </div>
            <div className="flex lg:justify-end">
              <Button href={siteConfig.accessControlUrl} variant="ghost">Visit Access Control Site</Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-navy">
        <Container className="py-16 text-center">
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
            Ready to discuss your project?
          </h2>
          <div className="mt-8 flex justify-center">
            <Button href="/contact">Get a Quote</Button>
          </div>
        </Container>
      </section>

      <JsonLd data={servicesProductJsonLd()} />
    </>
  );
}
