import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/schema";
import { sendMail, verifyRecaptcha } from "@/lib/email";
import { rateLimit } from "@/lib/rateLimit";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }
  const data = parsed.data;

  // honeypot — silently accept bots without sending
  if (data.website) return NextResponse.json({ ok: true });

  if (!(await verifyRecaptcha((body as Record<string, string>)?.recaptchaToken))) {
    return NextResponse.json({ error: "Verification failed" }, { status: 400 });
  }

  await sendMail({
    to: process.env.SALES_EMAIL || "",
    subject: `Website enquiry: ${data.subject} — ${data.firstName}`,
    text: `Name: ${data.firstName}
Email: ${data.email}
Company: ${data.company || "—"}
Subject: ${data.subject}

${data.message}`,
  });

  return NextResponse.json({ ok: true });
}
