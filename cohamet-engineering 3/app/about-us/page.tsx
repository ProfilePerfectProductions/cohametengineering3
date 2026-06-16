import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Download } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CertificationForm } from "@/components/forms/CertificationForm";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Cohamet Engineering — 51% Black woman-owned, ISO 9001:2015 certified precision machining established in 1972, with a branch serving Zambia.",
  alternates: { canonical: "/about-us" },
};

const whyChoose = [
  "Calibrated, regularly maintained machining equipment",
  "Tolerances as tight as 0.0015mm on outer diameters",
  "Continuously upskilled, experienced machinists",
  "ISO 9001:2015 quality management throughout",
  "Level 1 B-BBEE contributor",
  "Over 50 years of OEM manufacturing experience",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Cohamet Engineering"
        subtitle="Precision machining built on heritage, quality systems and a continuously skilled team."
        current="About Us"
      />

      <section className="py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <SectionHeading eyebrow="Our story" title="Engineering excellence since 1972" />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slatebody">
                <p>
                  Founded in 1972, Cohamet Engineering has grown into a trusted precision
                  engineering and machining partner for original equipment manufacturers across
                  Southern Africa. The company is 51% Black woman-owned and a Level 1 B-BBEE
                  contributor.
                </p>
                <p>
                  Our quality management system is certified to ISO 9001:2015, underpinning every
                  job we take on. A dedicated branch extends our spares, compliance and training
                  services into Zambia&apos;s mining and agriculture sectors.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-hairline shadow-card">
                <Image src="/images/gallery/cohamet-machined-bushings.jpg" alt="CNC-machined steel bushings beside a lathe inside the Cohamet Engineering workshop in Roodepoort" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container>
          <ScrollReveal>
            <SectionHeading center eyebrow="What we stand on" title="Three Pillars" />
          </ScrollReveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {siteConfig.pillars.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 0.08}>
                <Card className="h-full">
                  <span className="tolerance text-sm font-bold text-gold-bright">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slatebody">{p.body}</p>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <SectionHeading eyebrow="Why Cohamet" title="Why choose us" />
              <ul className="mt-8 space-y-3">
                {whyChoose.map((w) => (
                  <li key={w} className="flex gap-3 text-slatebody">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-bright" /> {w}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <Card>
                <SectionHeading eyebrow="Certifications" title="ISO 9001:2015 & B-BBEE Level 1" />
                <p className="mt-4 text-sm text-slatebody">
                  Download our current certificates, or request a copy using the form below.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <a href="/docs/cohamet-iso-9001-2015.pdf" className="inline-flex items-center gap-2 rounded-md border border-hairline px-4 py-3 text-sm font-semibold text-navy hover:border-gold">
                    <Download className="h-4 w-4" /> ISO 9001:2015 Certificate (PDF)
                  </a>
                  <a href="/docs/cohamet-bbbee-level-1.pdf" className="inline-flex items-center gap-2 rounded-md border border-hairline px-4 py-3 text-sm font-semibold text-navy hover:border-gold">
                    <Download className="h-4 w-4" /> B-BBEE Level 1 Certificate (PDF)
                  </a>
                </div>
              </Card>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="bg-navy">
        <Container className="py-20">
          <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-lift">
            <SectionHeading eyebrow="Request documents" title="Certification request" intro="Tell us which certificates you need and we'll email them to you." />
            <div className="mt-8">
              <CertificationForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
