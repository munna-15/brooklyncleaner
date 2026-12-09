# Premium Cleaning Website (Next.js 14, TypeScript, Tailwind)

## Client handover in 6 steps
1. `npm install`, then `npm run dev` to preview.
2. Edit **`src/config/siteConfig.ts`**: name, phone, email, currency (`$`/`£`), city, **map location** (`mapCenter` lat/lon), service areas, prices, reviews, FAQs, team, social links, WhatsApp number and theme colors.
3. Drop photos into **`public/images/`** using the file names in **`IMAGE_GUIDE.md`**. They appear automatically, no code edits.
4. Connect forms: copy `.env.example` to `.env.local` and set **one** of `RESEND_API_KEY` + `LEAD_TO_EMAIL` (emails every lead) or `LEAD_WEBHOOK_URL` (Zapier, Make, Google Sheets, CRM). All three forms (quote, booking, contact) post to `/api/lead`. With nothing set, leads are only logged, which is fine for a demo.
5. Set `NEXT_PUBLIC_SITE_URL` to the live domain (used for SEO and the sitemap).
6. `npm run build`, then deploy to Vercel (or any Node host).

## Home page order
Hero, proof + stats, services, how it works, why us, before/after, checklist, pricing + instant quote (`#quote`), service area (dotted globe), reviews, FAQ, closing CTA.
