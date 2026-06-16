"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { certificationSchema, type CertificationInput } from "@/lib/schema";
import { fieldBase, labelBase, errorBase, honeypot } from "./formStyles";
import { Button } from "@/components/ui/Button";

export function CertificationForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CertificationInput>({ resolver: zodResolver(certificationSchema) });

  async function onSubmit(values: CertificationInput) {
    setStatus("sending");
    try {
      const res = await fetch("/api/certification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error();
      setStatus("ok");
      reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelBase} htmlFor="c-first">First Name</label>
          <input id="c-first" className={fieldBase} {...register("firstName")} />
          {errors.firstName && <p className={errorBase}>{errors.firstName.message}</p>}
        </div>
        <div>
          <label className={labelBase} htmlFor="c-email">Email</label>
          <input id="c-email" type="email" className={fieldBase} {...register("email")} />
          {errors.email && <p className={errorBase}>{errors.email.message}</p>}
        </div>
      </div>
      <div>
        <label className={labelBase} htmlFor="c-company">Company</label>
        <input id="c-company" className={fieldBase} {...register("company")} />
      </div>
      <div>
        <label className={labelBase} htmlFor="c-message">Message</label>
        <textarea id="c-message" rows={4} className={fieldBase} {...register("message")} />
      </div>
      <fieldset className="space-y-2">
        <legend className={labelBase}>Certificates requested</legend>
        <label className="flex items-center gap-3 text-sm text-ink">
          <input type="checkbox" className="h-4 w-4 accent-gold" {...register("wantIso")} />
          ISO 9001:2015 certificate
        </label>
        <label className="flex items-center gap-3 text-sm text-ink">
          <input type="checkbox" className="h-4 w-4 accent-gold" {...register("wantBbbee")} />
          B-BBEE Level 1 certificate
        </label>
      </fieldset>
      <input type="text" tabIndex={-1} autoComplete="off" className={honeypot} {...register("website")} />

      <Button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Request Certificates"}
      </Button>
      {status === "ok" && (
        <p className="text-sm font-medium text-green-700">
          Request received — we&apos;ll email the selected certificates to you shortly.
        </p>
      )}
      {status === "error" && (
        <p className={errorBase}>Something went wrong. Please try again or email us directly.</p>
      )}
    </form>
  );
}
