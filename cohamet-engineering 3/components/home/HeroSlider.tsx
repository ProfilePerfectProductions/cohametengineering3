"use client";

import Image from "next/image";
import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const slides = [
  { src: "/images/hero-1.png", alt: "CNC machining centre cutting a precision component" },
  { src: "/images/hero-2.png", alt: "Cohamet Engineering workshop floor" },
  { src: "/images/hero-3.png", alt: "Finished precision-machined metal parts" },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), []);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next]);

  return (
    <section className="relative h-[78vh] min-h-[520px] w-full overflow-hidden bg-navy-dark">
      {slides.map((s, i) => (
        <div
          key={s.src}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={s.src}
            alt={s.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/90 via-navy-dark/70 to-navy-dark/30" />
        </div>
      ))}

      <div className="relative z-10 mx-auto flex h-full max-w-container flex-col justify-center px-5 sm:px-6 lg:px-8">
        <p className="eyebrow mb-4">Engineered for excellence</p>
        <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
          Precision Engineering &amp; Machining Since 1972
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/85">
          Your trusted partner for OEM manufacturing. Expert service in quality precision
          machining, engineered for excellence.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/contact">Request a Quote</Button>
          <Button href="/services" variant="outline">
            Our Services
          </Button>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-4">
        <button onClick={prev} aria-label="Previous slide" className="text-white/70 hover:text-gold">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-7 bg-gold" : "w-2 bg-white/40"
              }`}
            />
          ))}
        </div>
        <button onClick={next} aria-label="Next slide" className="text-white/70 hover:text-gold">
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </section>
  );
}
