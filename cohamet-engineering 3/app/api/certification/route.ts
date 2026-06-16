import { NextResponse } from "next/server";
import { certificationSchema } from "@/lib/schema";
import { sendMail, verifyRecaptcha } from "@/lib/email";
import { rateLimit } from "@/lib/rateLimit";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = certificationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }
  const data = parsed.data;
  if (data.website) return NextResponse.json({ ok: true });

  if (!(await verifyRecaptcha((body as Record<string, string>)?.recaptchaToken))) {
    return NextResponse.json({ error: "Verification failed" }, { status: 400 });
  }

  const requested = [
    data.wantIso ? "ISO 9001:2015 certificate" : null,
    data.wantBbbee ? "B-BBEE Level 1 certificate" : null,
  ]
    .filter(Boolean)
    .join(", ") || "None selected";

  await sendMail({
    to: process.env.SALES_EMAIL || "",
    subject: `Certificate request — ${data.firstName}`,
    text: `Name: ${data.firstName}
Email: ${data.email}
Company: ${data.company || "—"}
Certificates requested: ${requested}

${data.message || ""}`,
  });

  return NextResponse.json({ ok: true });
}
