"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { customerFeedbackSchema, type CustomerFeedbackInput } from "@/lib/schema";
import { fieldBase, labelBase, errorBase, honeypot } from "./formStyles";
import { ScaleRow, ChoiceRow } from "./fields";
import { Button } from "@/components/ui/Button";

function Fieldset({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-xl border border-hairline bg-white p-6">
      <legend className="px-2 font-display text-lg font-bold text-navy">{title}</legend>
      <div className="mt-2 space-y-5">{children}</div>
    </fieldset>
  );
}

const factorOptions = [
  "Met your needs",
  "Easy buying process",
  "Our reputation",
  "Your previous experience with us",
  "Value for money",
  "Convenience",
];

const satRows: { key: keyof CustomerFeedbackInput; label: string }[] = [
  { key: "satQuality", label: "Quality" },
  { key: "satValue", label: "Value for money" },
  { key: "satReliability", label: "Reliability" },
  { key: "satUsability", label: "Usability" },
  { key: "satCustomerService", label: "Customer service" },
];

export function CustomerFeedbackForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CustomerFeedbackInput>({ resolver: zodResolver(customerFeedbackSchema) });

  async function onSubmit(values: CustomerFeedbackInput) {
    setStatus("sending");
    try {
      const res = await fetch("/api/customer-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error();
      setStatus("ok");
      reset();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-8 text-center">
        <h2 className="font-display text-2xl font-bold text-ink">Thank you for your feedback</h2>
        <p className="mt-2 text-slatebody">
          We appreciate you taking the time — your responses help us keep improving.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <Fieldset title="Your details">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelBase} htmlFor="firstName">First Name</label>
            <input id="firstName" className={fieldBase} {...register("firstName")} />
            {errors.firstName && <p className={errorBase}>{errors.firstName.message}</p>}
          </div>
          <div>
            <label className={labelBase} htmlFor="lastName">Last Name</label>
            <input id="lastName" className={fieldBase} {...register("lastName")} />
            {errors.lastName && <p className={errorBase}>{errors.lastName.message}</p>}
          </div>
          <div>
            <label className={labelBase} htmlFor="company">Company</label>
            <input id="company" className={fieldBase} {...register("company")} />
          </div>
          <div>
            <label className={labelBase} htmlFor="city">City</label>
            <input id="city" className={fieldBase} {...register("city")} />
          </div>
          <div>
            <label className={labelBase} htmlFor="country">Country</label>
            <input id="country" className={fieldBase} {...register("country")} />
          </div>
          <div>
            <label className={labelBase} htmlFor="phone">Phone</label>
            <input id="phone" className={fieldBase} {...register("phone")} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelBase} htmlFor="email">Email Address</label>
            <input id="email" type="email" className={fieldBase} {...register("email")} />
            {errors.email && <p className={errorBase}>{errors.email.message}</p>}
          </div>
          <div className="sm:col-span-2">
            <label className={labelBase} htmlFor="productService">Name of Product / Service</label>
            <input id="productService" className={fieldBase} {...register("productService")} />
            {errors.productService && <p className={errorBase}>{errors.productService.message}</p>}
          </div>
        </div>
      </Fieldset>

      <Fieldset title="Your experience">
        <div>
          <p className="mb-2 text-sm font-medium text-ink">How well does our product/service meet your expectations?</p>
          <ChoiceRow reg={register("expectations")} options={["Very poorly", "Poorly", "Moderately", "Well", "Very well"]} />
          {errors.expectations && <p className={errorBase}>Please select an option</p>}
        </div>
        <div>
          <p className="mb-2 text-sm font-medium text-ink">How likely are you to use this product/service again?</p>
          <ChoiceRow reg={register("useAgain")} options={["Not at all", "Slightly", "Maybe", "Very", "Extremely"]} />
          {errors.useAgain && <p className={errorBase}>Please select an option</p>}
        </div>
        <ScaleRow
          label="How likely are you to recommend this product/service to friends, family or colleagues?"
          reg={register("recommend")}
          points={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}
          lowLabel="Not at all"
          highLabel="Extremely"
          error={errors.recommend && "Please select a rating"}
        />
      </Fieldset>

      <Fieldset title="Your decision">
        <div>
          <p className="mb-2 text-sm font-medium text-ink">What factors helped in your decision to choose us? (select all that apply)</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {factorOptions.map((f) => (
              <label key={f} className="flex items-center gap-2 text-sm text-slatebody">
                <input type="checkbox" value={f} className="h-4 w-4 accent-gold" {...register("factors")} />
                {f}
              </label>
            ))}
          </div>
          <input className={`${fieldBase} mt-3`} placeholder="Other (please specify)" {...register("factorsOther")} />
        </div>
      </Fieldset>

      <Fieldset title="Quality & satisfaction">
        <ScaleRow
          label="How would you rate the quality of our product/service?"
          reg={register("qualityRating")}
          points={[1, 2, 3, 4, 5]}
          lowLabel="Extremely low"
          highLabel="Extremely high"
          error={errors.qualityRating && "Please select a rating"}
        />
        <div className="mt-2 space-y-1">
          <p className="mb-1 text-sm font-medium text-ink">Rate your satisfaction (1 = extremely dissatisfied, 5 = extremely satisfied)</p>
          {satRows.map((row) => (
            <div key={row.key} className="flex flex-col gap-1 border-b border-hairline py-2 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm text-ink">{row.label}</span>
              <ScaleRow reg={register(row.key)} points={[1, 2, 3, 4, 5]} />
            </div>
          ))}
        </div>
        <div>
          <label className={labelBase} htmlFor="suggestions">Do you have any suggestions for improving our product/service?</label>
          <textarea id="suggestions" rows={3} className={fieldBase} {...register("suggestions")} />
        </div>
      </Fieldset>

      <input type="text" tabIndex={-1} autoComplete="off" className={honeypot} {...register("website")} />

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Submitting…" : "Submit Feedback"}
        </Button>
        {status === "error" && (
          <p className={errorBase}>Something went wrong. Please try again or email us directly.</p>
        )}
      </div>
    </form>
  );
}
