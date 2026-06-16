"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { supplierEvaluationSchema, type SupplierEvaluationInput } from "@/lib/schema";
import { fieldBase, labelBase, errorBase, honeypot } from "./formStyles";
import { YesNoRow } from "./fields";
import { Button } from "@/components/ui/Button";

function Fieldset({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-xl border border-hairline bg-white p-6">
      <legend className="px-2 font-display text-lg font-bold text-navy">{title}</legend>
      <div className="mt-2 space-y-5">{children}</div>
    </fieldset>
  );
}

export function SupplierEvaluationForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SupplierEvaluationInput>({ resolver: zodResolver(supplierEvaluationSchema) });

  async function onSubmit(values: SupplierEvaluationInput) {
    setStatus("sending");
    try {
      const res = await fetch("/api/supplier-evaluation", {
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
        <h2 className="font-display text-2xl font-bold text-ink">Thank you</h2>
        <p className="mt-2 text-slatebody">
          Your supplier evaluation has been submitted. Our procurement team will be in touch.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <Fieldset title="Company details">
        <div>
          <label className={labelBase} htmlFor="company">Company Name</label>
          <input id="company" className={fieldBase} {...register("company")} />
          {errors.company && <p className={errorBase}>{errors.company.message}</p>}
        </div>
        <div>
          <label className={labelBase} htmlFor="address">Company Physical Address</label>
          <input id="address" className={fieldBase} {...register("address")} />
          {errors.address && <p className={errorBase}>{errors.address.message}</p>}
        </div>
        <div>
          <label className={labelBase} htmlFor="businessType">Business Type</label>
          <input id="businessType" className={fieldBase} {...register("businessType")} />
        </div>
        <div>
          <label className={labelBase} htmlFor="productsServices">Products or Services Offered</label>
          <textarea id="productsServices" rows={2} className={fieldBase} {...register("productsServices")} />
        </div>
      </Fieldset>

      <Fieldset title="Sales contact person">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelBase} htmlFor="salesRole">Role / Title</label>
            <input id="salesRole" className={fieldBase} placeholder="e.g. Customer Relations Consultant" {...register("salesRole")} />
          </div>
          <div>
            <label className={labelBase} htmlFor="salesName">Name</label>
            <input id="salesName" className={fieldBase} {...register("salesName")} />
            {errors.salesName && <p className={errorBase}>{errors.salesName.message}</p>}
          </div>
          <div>
            <label className={labelBase} htmlFor="salesPhone">Phone</label>
            <input id="salesPhone" className={fieldBase} {...register("salesPhone")} />
            {errors.salesPhone && <p className={errorBase}>{errors.salesPhone.message}</p>}
          </div>
          <div>
            <label className={labelBase} htmlFor="salesEmail">Email</label>
            <input id="salesEmail" type="email" className={fieldBase} {...register("salesEmail")} />
            {errors.salesEmail && <p className={errorBase}>{errors.salesEmail.message}</p>}
          </div>
        </div>
      </Fieldset>

      <Fieldset title="Accounts contact person">
        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label className={labelBase} htmlFor="accountsName">Name</label>
            <input id="accountsName" className={fieldBase} {...register("accountsName")} />
          </div>
          <div>
            <label className={labelBase} htmlFor="accountsPhone">Phone</label>
            <input id="accountsPhone" className={fieldBase} {...register("accountsPhone")} />
          </div>
          <div>
            <label className={labelBase} htmlFor="accountsEmail">Email</label>
            <input id="accountsEmail" type="email" className={fieldBase} {...register("accountsEmail")} />
            {errors.accountsEmail && <p className={errorBase}>{errors.accountsEmail.message}</p>}
          </div>
        </div>
      </Fieldset>

      <Fieldset title="Certification & documentation">
        <YesNoRow label="Do you have a company profile or company policy document?" reg={register("hasCompanyProfile")} error={errors.hasCompanyProfile?.message} />
        <YesNoRow label="Do you have ISO 9001 certification?" reg={register("hasIso9001")} error={errors.hasIso9001?.message} />
        <YesNoRow label="Do you have ISO 14001 / OHSAS certification?" reg={register("hasIso14001Ohsas")} error={errors.hasIso14001Ohsas?.message} />
      </Fieldset>

      <Fieldset title="Operations">
        <YesNoRow label="Do you engage with your customers regularly?" reg={register("engageCustomers")} error={errors.engageCustomers?.message} />
        <YesNoRow label="Do you send written quotations?" reg={register("sendQuotation")} error={errors.sendQuotation?.message} />
        <YesNoRow label="Do you have an inspection process for orders?" reg={register("inspectionProcess")} error={errors.inspectionProcess?.message} />
        <YesNoRow label="Do you have a monitoring process for orders?" reg={register("monitoringProcess")} error={errors.monitoringProcess?.message} />
        <YesNoRow label="Do you have a verifying process for orders?" reg={register("verifyingProcess")} error={errors.verifyingProcess?.message} />
        <YesNoRow label="Would you be willing to do virtual customer calls?" reg={register("virtualCalls")} error={errors.virtualCalls?.message} />
      </Fieldset>

      <Fieldset title="Deliveries">
        <YesNoRow label="Do you send out certificates with your deliveries? (i.e. test certificate, etc.)" reg={register("sendCertificates")} error={errors.sendCertificates?.message} />
      </Fieldset>

      <Fieldset title="Health, safety & environment">
        <YesNoRow label="Do employees wear protective gear?" reg={register("protectiveGear")} error={errors.protectiveGear?.message} />
        <YesNoRow label="Does the company have health & safety policies & procedures in place?" reg={register("healthSafetyPolicies")} error={errors.healthSafetyPolicies?.message} />
      </Fieldset>

      <Fieldset title="Returns & social media">
        <div>
          <label className={labelBase} htmlFor="returnsTerms">What are the terms and conditions for returns?</label>
          <textarea id="returnsTerms" rows={2} className={fieldBase} {...register("returnsTerms")} />
        </div>
        <div>
          <label className={labelBase} htmlFor="websiteUrl">Website</label>
          <input id="websiteUrl" className={fieldBase} placeholder="https://" {...register("websiteUrl")} />
        </div>
        <div>
          <label className={labelBase} htmlFor="socialLinks">Social media platforms (LinkedIn, Facebook, Instagram, YouTube)</label>
          <textarea id="socialLinks" rows={2} className={fieldBase} {...register("socialLinks")} />
        </div>
      </Fieldset>

      <input type="text" tabIndex={-1} autoComplete="off" className={honeypot} {...register("website")} />

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Submitting…" : "Submit Evaluation"}
        </Button>
        {status === "error" && (
          <p className={errorBase}>Something went wrong. Please try again or email us directly.</p>
        )}
      </div>
    </form>
  );
}
