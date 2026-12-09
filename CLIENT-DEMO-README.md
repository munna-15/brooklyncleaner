# Cleaning Homepage Demo

A one-page client preview built from the supplied cleaning website source.

## Run locally
1. Install Node.js (use the version supported by the installed Next.js release).
2. Run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.

## Rebrand this demo
Edit **`src/config/siteConfig.ts`**. It is the single source of truth for:
- Business name, tagline, phone, email, address, service areas and hours
- Brand colors and pricing
- Services, add-ons, packages and checklists
- Reviews, FAQs, stats, team and social links

Replace every sample business detail and verify all claims before sharing with a real client. Replace images in `public/images/` while keeping the filenames used by the image components.

## One-page navigation
The header and footer link to homepage sections: Home, Services, Our Work, About, Reviews, Service Areas, FAQ and Get a Quote. Separate marketing pages were removed from this preview package. The lead API route is retained for the quote form.

## Deployment
The original Cloudflare/OpenNext scripts and configuration are retained. Configure the deployment environment and verify the build before deploying.

## Brooklyn Cleaning Services Inc. demo notes
- Branding, contact details, services, team and offers live in `src/config/siteConfig.ts`.
- Logo: `public/logo.svg` (full), `src/app/icon.svg` (favicon), and the `Mark`/`Wordmark` components in `src/components/Chrome.tsx`.
- Prices in `siteConfig.ts` are demo placeholders. Confirm real rates with the client.
- The Reviews section is hidden until real reviews are supplied (`src/components/Reviews.tsx` is kept).
- Photos in `public/images/` are still the original demo photos; swap in Brooklyn photos by keeping the same filenames.
