# Cohamet Engineering — Website

Precision engineering & machining company site. Next.js 14 (App Router) · TypeScript · Tailwind CSS.

## Run locally
```bash
npm install
cp .env.local.example .env.local   # then fill in values
npm run dev                         # http://localhost:3000
```
Build for production: `npm run build` then `npm start`. (`npm run build` also generates `sitemap.xml` + `robots.txt` via the postbuild step — these need network access to Google Fonts, available on any normal machine and on Vercel.)

## Pages
`/` Home · `/about-us` · `/services` · `/gallery` · `/cnc-training` · `/zambia` · `/contact`

Standalone forms (not in the header nav, `noindex`, excluded from sitemap — share by direct link/QR):
`/supplier-evaluation` (Supplier Evaluation CQF008AE) · `/customer-feedback` (Customer Feedback Survey)

API routes: `/api/contact`, `/api/training`, `/api/certification`, `/api/supplier-evaluation`, `/api/customer-feedback`.

## Environment variables (`.env.local`)
| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Resend API key for sending form emails |
| `MAIL_FROM` | Verified sender, e.g. `Cohamet Website <noreply@cohametengineering.co.za>` |
| `SALES_EMAIL` | Recipient for contact + certificate requests |
| `TRAINING_EMAIL` | Recipient for training applications |
| `ZAMBIA_EMAIL` | Zambia enquiries (already known) |
| `SUPPLIER_EMAIL` | Recipient for supplier evaluations (falls back to `SALES_EMAIL`) |
| `FEEDBACK_EMAIL` | Recipient for customer feedback (falls back to `SALES_EMAIL`) |
| `RECAPTCHA_SITE_KEY` / `RECAPTCHA_SECRET_KEY` | reCAPTCHA v3 (optional; skipped if unset) |
| `NEXT_PUBLIC_GA_ID` | GA4 measurement ID (optional) |
| `NEXT_PUBLIC_SITE_URL` | Production URL, used for sitemap + metadata |

Forms degrade gracefully in dev: with no `RESEND_API_KEY` they log the submission to the console instead of sending, and reCAPTCHA is skipped when no keys are present.

## Assets to replace (currently branded placeholders)
All live in `/public/images/` and `/public/docs/`:
- `hero-1.png`, `hero-2.png`, `hero-3.png` — homepage hero slides (≈1600×900)
- `gallery-*.png` — 9 gallery items (≈800×600)
- `gallery-facility.png` — also used on Home + About
- `og-default.png` — social share image (1200×630)
- `images/clients/*.png` — **client logos for the homepage scroller** (Actom, Bidvest, Eaton, Everlast, Karo, KSB, Motheo, Nissan), cleaned onto white. Add/remove by editing the `companies` array in `lib/siteConfig.ts`.
- `logo.png`, `logo-mark.png`, `logo-transparent.png`, `app/icon.png` — **now set to the real Cohamet logo** (generated from the supplied 500×500 image). Replace with a higher-resolution or vector/transparent version when available for the crispest result.
- `docs/cohamet-iso-9001-2015.pdf`, `docs/cohamet-bbbee-level-1.pdf` — real certificates

Keep the same filenames and the site picks them up automatically. Image references and alt text live in `lib/siteConfig.ts`.

## Content
Almost all copy/content is centralised in **`lib/siteConfig.ts`** (contact details, services, pillars, gallery, training phases, etc.). Update the phone number and the SA `info@` email there — they're placeholders.

## Tech notes
- SEO: per-page `metadata`, OpenGraph/Twitter, JSON-LD (LocalBusiness, Product, Course, BreadcrumbList), `next-sitemap`.
- Forms: `react-hook-form` + `zod`, honeypot + optional reCAPTCHA, per-IP rate limiting, Resend email.
- Animations: framer-motion scroll reveals + custom hero slider; `prefers-reduced-motion` respected.

## Deploy (GitHub → Vercel)
1. Push to GitHub (`git init` is already set up if you run it; commit + push).
2. Import the repo at vercel.com (auto-detects Next.js).
3. Add all env vars in Vercel → Settings → Environment Variables.
4. Verify your domain in Resend (DNS records) so live emails send.

See `cohamet-windsurf-build-and-github.md` for the full GitHub + Vercel walkthrough.
