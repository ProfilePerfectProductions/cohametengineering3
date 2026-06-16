import { ReactNode } from "react";

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-hairline bg-white p-6 shadow-card transition-shadow hover:shadow-lift ${className}`}
    >
      {children}
    </div>
  );
}
