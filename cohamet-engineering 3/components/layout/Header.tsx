"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { Button } from "@/components/ui/Button";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Cohamet Engineering home">
      <span className="grid h-11 w-11 place-items-center rounded-md bg-white p-1 shadow-sm">
        <Image
          src="/images/logo-mark.png"
          alt="Cohamet Engineering logo"
          width={40}
          height={40}
          className="h-full w-full object-contain"
          priority
        />
      </span>
      <span className="leading-none">
        <span className="block font-display text-xl font-extrabold tracking-tight text-white">
          Cohamet
        </span>
        <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-gold-soft">
          ISO 9001:2015 · Since 1972
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 backdrop-blur">
      <div className="mx-auto flex max-w-container items-center justify-between px-5 py-3 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded px-3 py-2 text-sm font-medium transition-colors ${
                  active ? "text-gold" : "text-white/85 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button href="/contact">Request a Quote</Button>
        </div>

        <button
          className="text-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-navy lg:hidden">
          <nav className="mx-auto flex max-w-container flex-col px-5 py-3">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/5 py-3 text-base font-medium text-white/90"
              >
                {item.label}
              </Link>
            ))}
            <Button href="/contact" className="mt-4">
              Request a Quote
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
