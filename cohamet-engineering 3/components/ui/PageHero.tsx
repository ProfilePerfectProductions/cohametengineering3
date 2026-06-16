import { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function PageHero({
  title,
  subtitle,
  current,
  children,
}: {
  title: string;
  subtitle?: string;
  current: string;
  children?: ReactNode;
}) {
  return (
    <>
      <section className="bg-navy">
        <div className="mx-auto max-w-container px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
          <p className="eyebrow mb-3">Cohamet Engineering</p>
          <h1 className="font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            {title}
          </h1>
          {subtitle && <p className="mt-5 max-w-2xl text-lg text-white/80">{subtitle}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-4">{children}</div>}
        </div>
      </section>
      <Breadcrumbs current={current} />
    </>
  );
}
