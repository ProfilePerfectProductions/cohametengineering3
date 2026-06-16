import { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2
        className={`font-display text-3xl font-extrabold leading-tight sm:text-4xl ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      <div className={`rule-gold mt-4 ${center ? "mx-auto" : ""}`} />
      {intro && (
        <p className={`mt-5 text-base leading-relaxed ${light ? "text-white/80" : "text-slatebody"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
