import Image from "next/image";
import Link from "next/link";
import { Linkedin, MapPin, Phone, Mail, Clock } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export function Footer() {
  const { contact } = siteConfig;
  return (
    <footer className="bg-navy-dark text-white/80">
      <div className="mx-auto grid max-w-container gap-10 px-5 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-md bg-white p-1">
              <Image
                src="/images/logo-mark.png"
                alt="Cohamet Engineering logo"
                width={44}
                height={44}
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-display text-2xl font-extrabold text-white">Cohamet</span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">
            Precision engineering &amp; machining since 1972. ISO 9001:2015 certified,
            Level&nbsp;1 B-BBEE, 51% Black woman-owned.
          </p>
          <Link
            href={contact.linkedin}
            aria-label="Cohamet on LinkedIn"
            className="mt-5 inline-grid h-10 w-10 place-items-center rounded-md border border-white/15 hover:border-gold hover:text-gold"
          >
            <Linkedin className="h-5 w-5" />
          </Link>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {siteConfig.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-gold" /> {contact.address}
            </li>
            <li className="flex gap-3">
              <Phone className="h-5 w-5 shrink-0 text-gold" /> {contact.phone}
            </li>
            <li className="flex gap-3">
              <Mail className="h-5 w-5 shrink-0 text-gold" />
              <span>
                {contact.emailSA}
                <br />
                {contact.emailZambia}
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Operating Hours
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {contact.hours.map((h) => (
              <li key={h.day} className="flex gap-3">
                <Clock className="h-5 w-5 shrink-0 text-gold" />
                <span>
                  {h.day}
                  <br />
                  <span className="tolerance text-white/60">{h.time}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-container px-5 py-5 text-xs text-white/50 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
