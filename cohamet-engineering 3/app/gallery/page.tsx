import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { galleryJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Precision-machined parts by Cohamet Engineering — zinc-plated and brass studs, fasteners, bushings and hex fittings, machined to tolerances as tight as 0.0015mm in Roodepoort.",
  keywords: [
    "precision machining",
    "CNC machined parts",
    "threaded studs",
    "brass fasteners",
    "machined bushings",
    "Roodepoort engineering",
  ],
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery | Cohamet Engineering",
    description:
      "Precision-machined components and workshop facilities at Cohamet Engineering, Roodepoort.",
    images: ["/images/gallery/cohamet-machined-bushings.jpg"],
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Our Work"
        subtitle="A selection of precision components, fasteners and facilities."
        current="Gallery"
      />

      <section className="py-16">
        <Container>
          <GalleryGrid />
        </Container>
      </section>

      <section className="bg-navy">
        <Container className="py-12">
          <div className="grid gap-8 text-center sm:grid-cols-3">
            <div>
              <p className="tolerance text-3xl font-extrabold text-gold">0.0015mm</p>
              <p className="mt-1 text-sm text-white/70">Tolerance on ODs</p>
            </div>
            <div>
              <p className="tolerance text-3xl font-extrabold text-gold">50+</p>
              <p className="mt-1 text-sm text-white/70">Years Experience</p>
            </div>
            <div>
              <p className="tolerance text-3xl font-extrabold text-gold">ISO 9001</p>
              <p className="mt-1 text-sm text-white/70">Certified</p>
            </div>
          </div>
        </Container>
      </section>

      <JsonLd data={galleryJsonLd()} />
    </>
  );
}
