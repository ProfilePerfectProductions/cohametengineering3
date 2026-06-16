"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { contactSchema, type ContactInput } from "@/lib/schema";
import { fieldBase, labelBase, errorBase, honeypot } from "./formStyles";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(values: ContactInput) {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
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
          <label className={labelBase} htmlFor="firstName">First Name</label>
          <input id="firstName" className={fieldBase} {...register("firstName")} />
          {errors.firstName && <p className={errorBase}>{errors.firstName.message}</p>}
        </div>
        <div>
          <label className={labelBase} htmlFor="email">Email</label>
          <input id="email" type="email" className={fieldBase} {...register("email")} />
          {errors.email && <p className={errorBase}>{errors.email.message}</p>}
        </div>
      </div>
      <div>
        <label className={labelBase} htmlFor="company">Company Name</label>
        <input id="company" className={fieldBase} {...register("company")} />
      </div>
      <div>
        <label className={labelBase} htmlFor="subject">Subject</label>
        <select id="subject" className={fieldBase} defaultValue="General Enquiry" {...register("subject")}>
          <option>General Enquiry</option>
          <option>Request a Quote</option>
          <option>Training</option>
        </select>
      </div>
      <div>
        <label className={labelBase} htmlFor="message">Message</label>
        <textarea id="message" rows={5} className={fieldBase} {...register("message")} />
        {errors.message && <p className={errorBase}>{errors.message.message}</p>}
      </div>
      <input type="text" tabIndex={-1} autoComplete="off" className={honeypot} {...register("website")} />

      <Button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Submit Enquiry"}
      </Button>
      {status === "ok" && (
        <p className="text-sm font-medium text-green-700">
          Thank you — your message has been sent. We&apos;ll be in touch shortly.
        </p>
      )}
      {status === "error" && (
        <p className={errorBase}>Something went wrong. Please try again or email us directly.</p>
      )}
    </form>
  );
}
