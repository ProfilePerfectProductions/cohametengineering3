import { NextResponse } from "next/server";
import { customerFeedbackSchema } from "@/lib/schema";
import { sendMail, verifyRecaptcha } from "@/lib/email";
import { rateLimit } from "@/lib/rateLimit";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = customerFeedbackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }
  const d = parsed.data;
  if (d.website) return NextResponse.json({ ok: true });

  if (!(await verifyRecaptcha((body as Record<string, string>)?.recaptchaToken))) {
    return NextResponse.json({ error: "Verification failed" }, { status: 400 });
  }

  const factors = d.factors.length ? d.factors.join(", ") : "—";
  const text = `CUSTOMER FEEDBACK SURVEY

— Respondent —
Name: ${d.firstName} ${d.lastName}
Company: ${d.company || "—"}
City: ${d.city || "—"}
Country: ${d.country || "—"}
Phone: ${d.phone || "—"}
Email: ${d.email}
Product/Service: ${d.productService}

— Experience —
Meets expectations: ${d.expectations}
Likely to use again: ${d.useAgain}
Likely to recommend (0-10 / NPS): ${d.recommend}

— Decision factors —
${factors}${d.factorsOther ? ` | Other: ${d.factorsOther}` : ""}

— Quality & satisfaction (1-5) —
Overall quality rating: ${d.qualityRating}
Quality: ${d.satQuality}
Value for money: ${d.satValue}
Reliability: ${d.satReliability}
Usability: ${d.satUsability}
Customer service: ${d.satCustomerService}

— Suggestions —
${d.suggestions || "—"}`;

  await sendMail({
    to: process.env.FEEDBACK_EMAIL || process.env.SALES_EMAIL || "",
    subject: `Customer Feedback — ${d.firstName} ${d.lastName}${d.company ? ` (${d.company})` : ""}`,
    text,
  });

  return NextResponse.json({ ok: true });
}
