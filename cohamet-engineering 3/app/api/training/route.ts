import { NextResponse } from "next/server";
import { trainingSchema } from "@/lib/schema";
import { sendMail, verifyRecaptcha } from "@/lib/email";
import { rateLimit } from "@/lib/rateLimit";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = trainingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }
  const data = parsed.data;
  if (data.website) return NextResponse.json({ ok: true });

  if (!(await verifyRecaptcha((body as Record<string, string>)?.recaptchaToken))) {
    return NextResponse.json({ error: "Verification failed" }, { status: 400 });
  }

  await sendMail({
    to: process.env.TRAINING_EMAIL || "",
    subject: `CNC Training application — ${data.firstName} ${data.lastName}`,
    text: `Name: ${data.firstName} ${data.lastName}
Email: ${data.email}
Training type: ${data.trainingType}`,
  });

  return NextResponse.json({ ok: true });
}
