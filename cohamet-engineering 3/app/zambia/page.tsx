import type { Metadata } from "next";
import { Mail, Pickaxe, Sprout, FileCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Zambia",
  description:
    "Engineering spares, fire safety, compliance and ISO 9001:2015 training for Zambia's mining and agriculture sectors.",
  alternates: { canonical: "/zambia" },
};

export default function ZambiaPage() {
  return (
    <>
      <PageHero
        title="Engineered for Zambia"
        subtitle="Spares, fire safety, compliance & training — for mining and agriculture."
        current="Zambia"
      >
        <Button href="/contact">Request a Quote</Button>
        <Button href="#diy" variant="outline">Get DIY Docs</Button>
      </PageHero>

      <section className="py-20">
        <Container>
          <ScrollReveal>
            <SectionHeading eyebrow="Local capability" title="Core services & products" />
          </ScrollReveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.zambiaServices.map((s, i) => (
              <ScrollReveal key={s} delay={(i % 3) * 0.06}>
                <Card className="h-full">
                  <FileCheck className="h-8 w-8 text-gold-bright" />
                  <h3 className="mt-4 font-display text-lg font-bold text-ink">{s}</h3>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <ScrollReveal>
              <div className="h-full rounded-xl border border-hairline bg-white p-8">
                <Pickaxe className="h-9 w-9 text-gold-bright" />
                <h3 className="mt-4 font-display text-2xl font-bold text-ink">Mining (Copperbelt)</h3>
                <p className="mt-3 text-slatebody">
                  Spares, fire equipment and safety compliance tailored to the demands of Copperbelt
                  mining operations.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="h-full rounded-xl border border-hairline bg-white p-8">
                <Sprout className="h-9 w-9 text-gold-bright" />
                <h3 className="mt-4 font-display text-2xl font-bold text-ink">Agriculture</h3>
                <p className="mt-3 text-slatebody">
                  Engineering spares and health &amp; safety support for agricultural operations
                  across the region.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section id="diy" className="py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <ScrollReveal>
              <SectionHeading eyebrow="Self-managed" title="DIY compliance" intro="Self-manage your ISO 9001 and safety files with our DIY online documentation — practical, editable and built for your operation." />
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="rounded-2xl bg-navy p-8 text-white">
                <h3 className="font-display text-2xl font-bold">Free intro</h3>
                <p className="mt-3 text-white/80">
                  Start with a free introduction to Customer Service Training, aligned to ISO 9001.
                </p>
                <Button href="/contact" className="mt-6">Start Free Intro</Button>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="bg-navy">
        <Container className="py-14 text-center">
          <p className="eyebrow mb-3">Get in touch</p>
          <a href={`mailto:${siteConfig.contact.emailZambia}`} className="inline-flex items-center gap-3 font-display text-xl font-bold text-white hover:text-gold">
            <Mail className="h-6 w-6 text-gold" /> {siteConfig.contact.emailZambia}
          </a>
        </Container>
      </section>
    </>
  );
}
