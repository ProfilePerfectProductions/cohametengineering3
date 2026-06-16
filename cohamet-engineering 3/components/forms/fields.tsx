"use client";

import { UseFormRegisterReturn } from "react-hook-form";
import { labelBase, errorBase } from "./formStyles";

export function YesNoRow({
  label,
  reg,
  error,
}: {
  label: string;
  reg: UseFormRegisterReturn;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-2 border-b border-hairline py-3 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-sm text-ink">{label}</span>
      <div className="flex shrink-0 gap-5">
        {["Yes", "No"].map((v) => (
          <label key={v} className="flex items-center gap-2 text-sm text-slatebody">
            <input type="radio" value={v} className="h-4 w-4 accent-gold" {...reg} />
            {v}
          </label>
        ))}
        {error && <span className={errorBase}>{error}</span>}
      </div>
    </div>
  );
}

export function ScaleRow({
  label,
  reg,
  points,
  lowLabel,
  highLabel,
  error,
}: {
  label?: string;
  reg: UseFormRegisterReturn;
  points: (string | number)[];
  lowLabel?: string;
  highLabel?: string;
  error?: string;
}) {
  return (
    <div className="py-2">
      {label && <p className="mb-2 text-sm font-medium text-ink">{label}</p>}
      <div className="flex items-center justify-between gap-1">
        {lowLabel && <span className="mr-2 shrink-0 text-xs text-slatebody">{lowLabel}</span>}
        <div className="flex flex-wrap gap-1.5">
          {points.map((p) => (
            <label
              key={String(p)}
              className="grid h-9 w-9 cursor-pointer place-items-center rounded-md border border-hairline text-sm text-slatebody transition-colors hover:border-gold has-[:checked]:border-gold has-[:checked]:bg-gold has-[:checked]:font-semibold has-[:checked]:text-ink"
            >
              <input type="radio" value={p} className="sr-only" {...reg} />
              {p}
            </label>
          ))}
        </div>
        {highLabel && <span className="ml-2 shrink-0 text-xs text-slatebody">{highLabel}</span>}
      </div>
      {error && <p className={errorBase}>{error}</p>}
    </div>
  );
}

export function ChoiceRow({
  reg,
  options,
}: {
  reg: UseFormRegisterReturn;
  options: string[];
}) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2">
      {options.map((o) => (
        <label key={o} className="flex items-center gap-2 text-sm text-slatebody">
          <input type="radio" value={o} className="h-4 w-4 accent-gold" {...reg} />
          {o}
        </label>
      ))}
    </div>
  );
}

export { labelBase };
