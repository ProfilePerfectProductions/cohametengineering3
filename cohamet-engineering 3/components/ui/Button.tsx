import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-gold text-ink hover:bg-gold-bright shadow-sm",
  outline:
    "border border-white/40 text-white hover:bg-white/10",
  ghost:
    "border border-hairline text-ink hover:border-gold hover:text-navy",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  type,
  onClick,
  disabled,
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 font-display text-sm font-semibold tracking-wide transition-colors disabled:opacity-50 disabled:pointer-events-none";
  const cls = `${base} ${styles[variant]} ${className}`;
  if (href) {
    const isExternal = /^https?:\/\//.test(href);
    if (isExternal) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  );
}
