import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;
const from = process.env.MAIL_FROM || "Cohamet Website <onboarding@resend.dev>";

type SendArgs = { to: string; subject: string; text: string };

/**
 * Sends an email via Resend. In development, or when no API key is set,
 * it logs the message instead of throwing so forms remain testable.
 */
export async function sendMail({ to, subject, text }: SendArgs) {
  if (!apiKey || !to) {
    console.log("[email] (not sent — missing RESEND_API_KEY or recipient)\n", {
      to,
      subject,
      text,
    });
    return { delivered: false as const };
  }
  const resend = new Resend(apiKey);
  await resend.emails.send({ from, to, subject, text });
  return { delivered: true as const };
}

/** Verifies a reCAPTCHA v3 token when keys are configured; no-op otherwise. */
export async function verifyRecaptcha(token?: string): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return true; // not configured — skip in dev
  if (!token) return false;
  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `secret=${secret}&response=${token}`,
    });
    const data = (await res.json()) as { success: boolean; score?: number };
    return data.success && (data.score ?? 1) >= 0.5;
  } catch {
    return false;
  }
}
