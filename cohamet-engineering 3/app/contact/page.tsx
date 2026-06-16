import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Cohamet Engineering in Roodepoort for quotes, training and general enquiries. SA and Zambia contact details and operating hours.",
  alternates: { canonical: "/contact" },
};

const { contact } = siteConfig;

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(contact.mapsQuery)}&output=embed`;
  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Send us your specifications, ask about training, or request a quote."
        current="Contact"
      />

      <section className="py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-hairline bg-white p-6">
              <MapPin className="h-7 w-7 text-gold-bright" />
              <h3 className="mt-4 font-display text-sm font-bold uppercase tracking-wide text-ink">Address</h3>
              <p className="mt-2 text-sm text-slatebody">{contact.address}</p>
            </div>
            <div className="rounded-xl border border-hairline bg-white p-6">
              <Phone className="h-7 w-7 text-gold-bright" />
              <h3 className="mt-4 font-display text-sm font-bold uppercase tracking-wide text-ink">Phone</h3>
              <p className="mt-2 text-sm text-slatebody">{contact.phone}</p>
            </div>
            <div className="rounded-xl border border-hairline bg-white p-6">
              <Mail className="h-7 w-7 text-gold-bright" />
              <h3 className="mt-4 font-display text-sm font-bold uppercase tracking-wide text-ink">Email</h3>
              <p className="mt-2 break-words text-sm text-slatebody">
                {contact.emailSA}
                <br />
                {contact.emailZambia}
              </p>
            </div>
            <div className="rounded-xl border border-hairline bg-white p-6">
              <Clock className="h-7 w-7 text-gold-bright" />
              <h3 className="mt-4 font-display text-sm font-bold uppercase tracking-wide text-ink">Hours</h3>
              <p className="mt-2 text-sm text-slatebody">
                {contact.hours.map((h) => (
                  <span key={h.day} className="block">
                    {h.day}: <span className="tolerance">{h.time}</span>
                  </span>
                ))}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="rounded-2xl border border-hairline bg-white p-8 shadow-card">
              <SectionHeading eyebrow="Send a message" title="Get in touch" />
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-hairline shadow-card">
              <iframe
                title="Cohamet Engineering location"
                src={mapSrc}
                className="h-full min-h-[420px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
