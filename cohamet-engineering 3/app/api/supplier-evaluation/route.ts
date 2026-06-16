import { NextResponse } from "next/server";
import { supplierEvaluationSchema } from "@/lib/schema";
import { sendMail, verifyRecaptcha } from "@/lib/email";
import { rateLimit } from "@/lib/rateLimit";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = supplierEvaluationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }
  const d = parsed.data;
  if (d.website) return NextResponse.json({ ok: true });

  if (!(await verifyRecaptcha((body as Record<string, string>)?.recaptchaToken))) {
    return NextResponse.json({ error: "Verification failed" }, { status: 400 });
  }

  const text = `SUPPLIER EVALUATION (CQF008AE)

— Company —
Company Name: ${d.company}
Physical Address: ${d.address}
Business Type: ${d.businessType || "—"}
Products/Services: ${d.productsServices || "—"}

— Sales contact —
Role: ${d.salesRole || "—"}
Name: ${d.salesName}
Phone: ${d.salesPhone}
Email: ${d.salesEmail}

— Accounts contact —
Name: ${d.accountsName || "—"}
Phone: ${d.accountsPhone || "—"}
Email: ${d.accountsEmail || "—"}

— Certification & documentation —
Company profile/policy document: ${d.hasCompanyProfile}
ISO 9001 certification: ${d.hasIso9001}
ISO 14001 / OHSAS certification: ${d.hasIso14001Ohsas}

— Operations —
Engage with customers regularly: ${d.engageCustomers}
Send written quotations: ${d.sendQuotation}
Inspection process for orders: ${d.inspectionProcess}
Monitoring process for orders: ${d.monitoringProcess}
Verifying process for orders: ${d.verifyingProcess}
Willing to do virtual customer calls: ${d.virtualCalls}

— Deliveries —
Send certificates with deliveries: ${d.sendCertificates}

— Health, safety & environment —
Employees wear protective gear: ${d.protectiveGear}
Health & safety policies & procedures: ${d.healthSafetyPolicies}

— Returns & social —
Returns terms: ${d.returnsTerms || "—"}
Website: ${d.websiteUrl || "—"}
Social media: ${d.socialLinks || "—"}`;

  await sendMail({
    to: process.env.SUPPLIER_EMAIL || process.env.SALES_EMAIL || "",
    subject: `Supplier Evaluation — ${d.company}`,
    text,
  });

  return NextResponse.json({ ok: true });
}
