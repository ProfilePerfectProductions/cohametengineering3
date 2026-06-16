import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export function Breadcrumbs({ current }: { current: string }) {
  const items = [
    { name: "Home", href: "/" },
    { name: current, href: "#" },
  ];
  return (
    <nav aria-label="Breadcrumb" className="border-b border-white/10 bg-navy-deep">
      <div className="mx-auto flex max-w-container items-center gap-2 px-5 py-3 text-sm text-white/70 sm:px-6 lg:px-8">
        <Link href="/" className="hover:text-gold">
          Home
        </Link>
        <ChevronRight className="h-4 w-4 text-white/40" />
        <span className="text-white">{current}</span>
      </div>
      <JsonLd data={breadcrumbJsonLd(items)} />
    </nav>
  );
}
