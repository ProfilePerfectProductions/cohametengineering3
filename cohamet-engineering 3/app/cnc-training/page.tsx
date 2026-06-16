import type { Metadata } from "next";
import { Check, Cpu, Wrench, GraduationCap } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TrainingForm } from "@/components/forms/TrainingForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { courseJsonLd } from "@/lib/jsonld";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "CNC Training",
  description:
    "Hands-on CNC machining training at Cohamet Engineering — from operator to advanced programming, aligned to an ISO curriculum with a certificate on completion.",
  alternates: { canonical: "/cnc-training" },
};

const features = [
  "ISO-aligned curriculum",
  "Hands-on, machine-based training",
  "Occupational health & safety grounding",
  "Quality control fundamentals",
  "Certificate on completion",
];

const technical = ["Machine operation & set-up", "Reading engineering drawings", "Tooling & work-holding", "CNC programming"];
const professional = ["Workplace safety & discipline", "Problem-solving", "Quality mindset", "Team communication"];

export default function TrainingPage() {
  return (
    <>
      <PageHero
        title="Closing the Skills Gap in CNC Machining"
        subtitle="Comprehensive, hands-on CNC education for the next generation of machinists."
        current="CNC Training"
      >
        <Button href="#apply">Apply for Next Intake</Button>
      </PageHero>

      <section className="py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <SectionHeading eyebrow="The programme" title="Learn precision machining by doing it" intro="Our programme pairs structured theory with real time on calibrated CNC machines, so trainees build genuine workshop competence — not just classroom knowledge." />
              <h3 className="mt-8 font-display text-lg font-bold text-ink">Who can apply</h3>
              <p className="mt-2 text-slatebody">
                Anyone with a genuine interest in fitting and turning who is ready to learn a
                precise, in-demand trade.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <Card>
                <h3 className="font-display text-lg font-bold text-ink">Programme features</h3>
                <ul className="mt-4 space-y-3">
                  {features.map((f) => (
                    <li key={f} className="flex gap-3 text-slatebody">
                      <Check className="h-5 w-5 shrink-0 text-gold-bright" /> {f}
                    </li>
                  ))}
                </ul>
              </Card>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20">
        <Container>
          <ScrollReveal>
            <SectionHeading center eyebrow="Your path" title="Four-phase learning path" />
          </ScrollReveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {siteConfig.trainingPhases.map((p, i) => (
              <ScrollReveal key={p.phase} delay={i * 0.08}>
                <div className="h-full rounded-xl border border-hairline bg-white p-6">
                  <span className="eyebrow">{p.phase}</span>
                  <h3 className="mt-2 font-display text-lg font-bold text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slatebody">{p.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <ScrollReveal>
            <SectionHeading center eyebrow="Outcomes" title="What you'll learn" />
          </ScrollReveal>
          <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
            <Card>
              <Cpu className="h-8 w-8 text-gold-bright" />
              <h3 className="mt-4 font-display text-lg font-bold text-ink">Technical skills</h3>
              <ul className="mt-3 space-y-2 text-sm text-slatebody">
                {technical.map((t) => <li key={t}>• {t}</li>)}
              </ul>
            </Card>
            <Card>
              <GraduationCap className="h-8 w-8 text-gold-bright" />
              <h3 className="mt-4 font-display text-lg font-bold text-ink">Professional development</h3>
              <ul className="mt-3 space-y-2 text-sm text-slatebody">
                {professional.map((t) => <li key={t}>• {t}</li>)}
              </ul>
            </Card>
          </div>
        </Container>
      </section>

      <section id="apply" className="bg-navy">
        <Container className="py-20">
          <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-lift">
            <SectionHeading eyebrow="Be part of our next intake" title="Sign up" intro="Register your interest and we'll be in touch about the next intake." />
            <div className="mt-8">
              <TrainingForm />
            </div>
            <div className="mt-6 flex flex-wrap gap-4 border-t border-hairline pt-6">
              <Button href="#apply">Apply Now</Button>
              <Button href="/contact" variant="ghost">
                <Wrench className="h-4 w-4" /> Email Us
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <JsonLd data={courseJsonLd()} />
    </>
  );
}
