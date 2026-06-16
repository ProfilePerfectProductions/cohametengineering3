import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Crosshair, Award, ArrowRight, GraduationCap, Lock } from "lucide-react";
import { HeroSlider } from "@/components/home/HeroSlider";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { siteConfig } from "@/lib/siteConfig";

const pillarIcons = [ShieldCheck, Crosshair, Award];

export default function HomePage() {
  return (
    <>
      <HeroSlider />

      {/* Established Excellence */}
      <section className="py-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Established 1972"
                title="Over five decades of precision, trust and proudly South African manufacturing"
                intro="Cohamet Engineering has delivered OEM-grade precision machining since 1972. We are 51% Black woman-owned, ISO 9001:2015 certified and a Level 1 B-BBEE contributor — combining heritage with modern CNC capability."
              />
              <div className="mt-8 flex flex-wrap gap-3">
                {siteConfig.badges.map((b) => (
                  <span
                    key={b}
                    className="rounded-full border border-hairline bg-mist px-4 py-2 text-sm font-medium text-navy"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-hairline shadow-card">
                <Image
                  src="/images/gallery/cohamet-machined-bushings.jpg"
                  alt="CNC-machined steel bushings beside a lathe inside the Cohamet Engineering workshop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* Three Pillars */}
      <section className="bg-mist py-20">
        <Container>
          <ScrollReveal>
            <SectionHeading
              center
              eyebrow="What we stand on"
              title="Three Pillars"
              intro="Every component we produce rests on the same foundations."
            />
          </ScrollReveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {siteConfig.pillars.map((p, i) => {
              const Icon = pillarIcons[i];
              return (
                <ScrollReveal key={p.title} delay={i * 0.08}>
                  <Card className="h-full">
                    <Icon className="h-9 w-9 text-gold-bright" />
                    <h3 className="mt-5 font-display text-xl font-bold text-ink">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slatebody">{p.body}</p>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Industries */}
      <section className="py-20">
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow="Sectors served"
              title="Industries We Support"
            />
          </ScrollReveal>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {siteConfig.industries.map((ind, i) => (
              <ScrollReveal key={ind} delay={i * 0.04}>
                <div className="rounded-lg border border-hairline bg-white p-5 text-center font-display text-sm font-semibold text-navy">
                  {ind}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Companies marquee */}
      <section className="border-y border-hairline bg-mist py-14">
        <Container>
          <p className="eyebrow mb-8 text-center">Companies we&apos;ve supported</p>
        </Container>
        <div className="relative overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-5 px-5 hover:[animation-play-state:paused]">
            {[...siteConfig.companies, ...siteConfig.companies].map((c, i) => (
              <div
                key={`${c.name}-${i}`}
                className="relative flex h-20 w-44 shrink-0 items-center justify-center rounded-xl border border-hairline bg-white shadow-card"
              >
                <Image
                  src={c.logo}
                  alt={`${c.name} logo`}
                  fill
                  sizes="176px"
                  className="object-contain p-5"
                />
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-mist to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-mist to-transparent" />
        </div>
      </section>

      {/* Two promo cards */}
      <section className="py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <ScrollReveal>
              <div className="flex h-full flex-col justify-between rounded-xl bg-navy p-8 text-white">
                <div>
                  <GraduationCap className="h-9 w-9 text-gold" />
                  <h3 className="mt-5 font-display text-2xl font-bold">CNC Training Programs</h3>
                  <p className="mt-3 text-white/80">
                    Closing the skills gap with hands-on CNC machining training, from operator to
                    advanced programming.
                  </p>
                </div>
                <Link href="/cnc-training" className="mt-6 inline-flex items-center gap-2 font-semibold text-gold hover:text-gold-bright">
                  Explore training <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-hairline bg-white p-8 shadow-card">
                <div>
                  <Lock className="h-9 w-9 text-gold-bright" />
                  <h3 className="mt-5 font-display text-2xl font-bold text-ink">
                    Access Control Solutions
                  </h3>
                  <p className="mt-3 text-slatebody">
                    Turnstiles and access hardware engineered and supported to the same precision
                    standard as our machining work.
                  </p>
                </div>
                <a
                  href={siteConfig.accessControlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-navy hover:text-gold-bright"
                >
                  Explore Access Control <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* Gallery preview */}
      <section className="bg-mist py-20">
        <Container>
          <ScrollReveal>
            <div className="flex items-end justify-between gap-4">
              <SectionHeading eyebrow="Our work" title="Precision, in detail" />
              <Link href="/gallery" className="hidden shrink-0 items-center gap-2 font-semibold text-navy hover:text-gold-bright sm:inline-flex">
                View full gallery <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {siteConfig.gallery.slice(0, 3).map((g, i) => (
              <ScrollReveal key={g.title} delay={i * 0.08}>
                <Link href="/gallery" className="group block overflow-hidden rounded-xl border border-hairline bg-white">
                  <div className="relative aspect-[4/3]">
                    <Image src={g.img} alt={g.alt} fill sizes="(max-width:640px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-4">
                    <p className="font-display text-sm font-semibold text-ink">{g.title}</p>
                    <p className="text-xs text-slatebody">{g.category}</p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-navy">
        <Container className="py-16 text-center">
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
            Ready to start your project?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Send us your drawings and specifications — we&apos;ll get back to you with a quote.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/contact">Request a Quote</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
