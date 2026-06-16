"use client";

import Image from "next/image";
import { useState } from "react";
import { siteConfig } from "@/lib/siteConfig";

export function GalleryGrid() {
  const [active, setActive] = useState("All");
  const items =
    active === "All"
      ? siteConfig.gallery
      : siteConfig.gallery.filter((g) => g.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {siteConfig.galleryCategories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              active === c
                ? "bg-navy text-white"
                : "border border-hairline bg-white text-slatebody hover:border-gold"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="masonry mt-10">
        {items.map((g) => (
          <figure key={g.title} className="overflow-hidden rounded-xl border border-hairline bg-white">
            <div className="relative aspect-[4/3]">
              <Image src={g.img} alt={g.alt} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="object-cover" />
            </div>
            <figcaption className="p-4">
              <p className="font-display text-sm font-semibold text-ink">{g.title}</p>
              <p className="text-xs text-slatebody">{g.category}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
