"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { trainingSchema, type TrainingInput } from "@/lib/schema";
import { siteConfig } from "@/lib/siteConfig";
import { fieldBase, labelBase, errorBase, honeypot } from "./formStyles";
import { Button } from "@/components/ui/Button";

export function TrainingForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TrainingInput>({ resolver: zodResolver(trainingSchema) });

  async function onSubmit(values: TrainingInput) {
    setStatus("sending");
    try {
      const res = await fetch("/api/training", {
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
          <label className={labelBase} htmlFor="t-first">First Name</label>
          <input id="t-first" className={fieldBase} {...register("firstName")} />
          {errors.firstName && <p className={errorBase}>{errors.firstName.message}</p>}
        </div>
        <div>
          <label className={labelBase} htmlFor="t-last">Last Name</label>
          <input id="t-last" className={fieldBase} {...register("lastName")} />
          {errors.lastName && <p className={errorBase}>{errors.lastName.message}</p>}
        </div>
      </div>
      <div>
        <label className={labelBase} htmlFor="t-email">Email</label>
        <input id="t-email" type="email" className={fieldBase} {...register("email")} />
        {errors.email && <p className={errorBase}>{errors.email.message}</p>}
      </div>
      <div>
        <label className={labelBase} htmlFor="t-type">Training Type</label>
        <select id="t-type" className={fieldBase} defaultValue={siteConfig.trainingTypes[0]} {...register("trainingType")}>
          {siteConfig.trainingTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <input type="text" tabIndex={-1} autoComplete="off" className={honeypot} {...register("website")} />

      <Button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Sign Up"}
      </Button>
      {status === "ok" && (
        <p className="text-sm font-medium text-green-700">
          Thanks — your application is in. We&apos;ll contact you about the next intake.
        </p>
      )}
      {status === "error" && (
        <p className={errorBase}>Something went wrong. Please try again or email us directly.</p>
      )}
    </form>
  );
}
