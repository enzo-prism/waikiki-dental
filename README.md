# Waikiki Dental

Modern Next.js site for Waikiki Dental — Dr. Michael Narodovich's family,
cosmetic, implant, and sedation practice in Roseville, CA.

## Stack

- Next.js App Router with statically generated marketing pages
- TypeScript
- Tailwind CSS v4 (design tokens in `src/app/globals.css`)
- lucide-react icons
- Custom accessible contact and appointment-request forms
- Vercel deployment

## Local development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No local env is required. Both forms post to `https://formspree.io/f/xeajvpnb`
via `src/lib/forms.ts`. `.env.example` documents
`NEXT_PUBLIC_FORMSPREE_CONTACT_ENDPOINT` if you want a dedicated Formspree form
for contact messages.

## Checks

```bash
npm test
npm run lint
npx tsc --noEmit
npm run build
```

`npm run build` prerenders every route as static HTML.

> Run these on Node 24 (see `engines` in `package.json`) — they match the Vercel build.

## Current environments

- **Production:** [waikikidental.com](https://waikikidental.com/)
- **Source of truth:** the `main` branch in GitHub
- **Vercel project:** `waikiki-dental-preview`
- **Verified site baseline:** December 9, 2026 SEO & AEO v2 release (60 static sitemap routes including 5 browser-only interactive patient tools under `/tools/`, 10 regional/demographic pages, 20 table-backed clinical guides under `/guides/`, `/llms-full.txt`, and IndexNow support). See `docs/PROJECT-STATUS.md`.

## Content & configuration

`src/lib/site.ts` is the single source of truth for site content: practice
details, hours, the service catalog (grouped by category), the doctor bio &
credentials, testimonials/review stats, payment options, verified Wikidata
`areaServed` and `medicalEntities`, and image paths. Service care guides live in
`src/lib/care-guides.ts`, 10 regional/demographic landing pages live in
`src/lib/local-areas.ts`, 20 Dr. Narodovich-reviewed patient guides (`/guides/`)
live in `src/lib/patient-guides.ts`, and 5 browser-only interactive planning
tools (`/tools/`) live in `src/lib/patient-tools.ts`. Edit content in those modules.

### Brand assets & imagery

The site uses the practice's real brand assets, sourced from the current
public waikikidental.com site and self-hosted in `public/media/`:

- `logo.png` — full-color hibiscus + "Waikiki DENTAL" wordmark. Cream surfaces
  only (`BrandLogo` in the header). Navy uses `WordmarkLockup` (SVG hibiscus +
  type), never this PNG.
- `hibiscus.png` — the flower alone (legacy asset; UI hibiscus is the SVG in
  `src/components/brand.tsx`)
- `dr-narodovich.jpg` — original studio portrait (275×412), kept as the
  archival source for `dr-narodovich-hd.jpg` (the rendered portrait).
- `dr-narodovich-avatar.jpg` — square face crop of the same real headshot;
  used on the homepage hero doctor card and the share card.
- `waikiki-team-2026.webp` — current team photograph published by the practice,
  in front of the office's hibiscus mural; used in the homepage team
  introduction and the doctor page's "In the office" section.
- `team-jessica.webp` and `team-nayeli.webp` — staff portraits cropped from
  official practice spotlights; used in the homepage profile cards.
- `art/tide-*` — original abstract artwork ("Tide"): posters plus silent
  WebM/MP4 loops for the homepage hero (day) and IV sedation hero (night).
  Rendered by `scripts/generate-abstract-art.py`, which also renders
  `public/social/waikiki-dental-share-v3.jpg`.

**Imagery rule:** use real photography of this practice or original abstract
art. No AI-generated or stock images of people, patients, or treatment rooms.
Artwork loops go through `AmbientVideo`
(`src/components/ambient-video.tsx`): poster first, video only on screen,
still for reduced-motion/data-saver visitors, and a visible pause control.

The team assets are optimized, metadata-free WebP files and are served locally;
the production site does not load Facebook embeds, trackers, or expiring social
CDN URLs. Source links, selection decisions, and the reuse boundary are recorded
in [`docs/MEDIA-PROVENANCE.md`](docs/MEDIA-PROVENANCE.md). Publication on an
official social account establishes source authenticity, but the practice should
still confirm ongoing website-reuse approval for those images.

### Post-launch operations

1. **Review freshness.** The Google rating, count, distribution, topic counts,
   and short excerpts in `site.ts` were verified on August 24, 2026. Re-check
   the live listing during routine content reviews and update the verification
   date whenever those values change.
2. **Form inbox verification.** The contact form is connected to Formspree;
   run the clinic-approved inbox delivery checklist in `docs/OPERATIONS.md`.
3. **Media reuse approval.** Confirm that the practice approves continued
   website use of the three team images listed in `docs/MEDIA-PROVENANCE.md`.

## Formspree integration

The contact form (`src/components/contact-form.tsx`) submits JSON to the public
Formspree endpoint `https://formspree.io/f/xeajvpnb`, configured in
`src/lib/forms.ts`. A successful HTTP response means Formspree accepted the
message for processing; it does not prove clinic inbox delivery. Set
`NEXT_PUBLIC_FORMSPREE_CONTACT_ENDPOINT` to a dedicated Formspree form if you
want a separate inbox. Never commit Formspree account tokens or private
credentials.

Appointment requests use the same default endpoint with a separate subject and
`form_type: "appointment_request"`. The front desk confirms each visit.

For each contact-form release, use an approved synthetic request to verify
Formspree inbox receipt, intended office notification, Reply-To behavior, spam
and domain controls, accessibility, and the unavailable-service fallback. Keep
the form limited to non-sensitive information unless the practice has
explicitly approved a compliant data-handling setup and vendor agreement.

See [Forms and release operations](docs/OPERATIONS.md) for payload details,
privacy boundaries, the delivery checklist, and the production release process.

## Conversion chrome

One coral scheduling verb. Do not add a third solid button.

- **Request Appointment** (coral) → `/request-appointment/` (Formspree request).
  Header at `lg+`, sticky mobile bar, navy homepage appointment card, interior
  `BookStrip`.
- **Call or text** (outline) → `tel:` the Roseville office.
- **Contact form** → Contact and office pages only. Homepage uses
  `VisitPanel showForm={false}`.

Skip-to-content, current-page underline, and a discreet Emergency link (xl+)
live in `src/components/site-chrome.tsx` and `src/components/site-nav.tsx`.

## Key features

- **Appointment requests** (`/request-appointment/`) — reply preference, optional
  weekday and time of day, and direct call, text and email links. Header and mobile CTAs still point
  here.
- **Contact form** — topic and reply chips, privacy confirmation, honeypot, and
  live Formspree delivery with honest success/error states.
- **SEO & AEO** — per-page metadata + canonicals, live-verified Wikidata
  `Dentist` JSON-LD (no self-serving `aggregateRating`), `Service` /
  `MedicalProcedure` / `ProfilePage` / `MedicalWebPage` / `Article` /
  `WebApplication` / `SpeakableSpecification` / `CollectionPage` /
  `BreadcrumbList` / `FAQPage` structured data, `/llms.txt`, `/llms-full.txt`,
  `sitemap.ts` (60 canonical URLs with per-route `lastModified`), explicit AI
  crawler allowlist in `robots.ts`, IndexNow verification & ping script,
  trailing-slash URLs. Legacy URLs 301/308 in `next.config.ts`; unknown slugs
  404 (`dynamicParams = false`).
- **Security headers** — `next.config.ts` sends a production CSP, framing and
  MIME-sniffing protection, a restrictive Permissions-Policy, and
  `X-Robots-Tag: noindex` on every host except `waikikidental.com`
  (tested in `src/lib/next-config-headers.test.ts`).
- **Practice familiarity** — a high-homepage team introduction uses current,
  practice-published photography to introduce Dr. Mike, Jessica, and Nayeli
  before visitors reach the service catalog.
- **Design system** — "Pacific Premium" palette anchored to the real brand
  (royal Pacific blue `#0051ae` from the logo, hibiscus coral CTAs, porcelain
  canvas, navy dark sections, gold ratings), Fraunces + Manrope, the practice's
  real logo and photos, reduced-motion-aware scroll reveals, and a sticky
  mobile Request/Call bar.

## Deployment

Hosted on Vercel in the `waikiki-dental-preview` project. `main` is the GitHub
source of truth and a production deployment must be verified after every push.
If the Git-triggered deployment does not start, deploy the reviewed checkout
with an authenticated `vercel deploy --prod --yes`.

```bash
npm ci
npm test
npm run lint
npx tsc --noEmit
npm run build
git push origin main
npx vercel deploy --prod --yes
npx vercel inspect <deployment-url>
```

The release is complete only when `origin/main` is the intended commit, the
deployment reports `target: production` and `Ready`, and
`https://waikikidental.com/` serves that deployment. Then confirm the
appointment page returns HTTP 200. Routine verification must not submit the
live Formspree form.

## Notes

The site preserves Waikiki Dental's public content facts: Roseville address,
phone, appointment request page, doctor bio, service menu, new-patient info, hours,
and testimonials. The service menu was last confirmed with the practice on
September 23, 2026: no dental bonding, and traditional (not same-day) crowns. `waikikidental.com` is the live canonical production domain
and matches `site.baseUrl`.

For a concise snapshot of shipped features, verification evidence, and remaining
launch gates, see [`docs/PROJECT-STATUS.md`](docs/PROJECT-STATUS.md).

For the privacy-safe GA4 route boundary, optional Vercel Analytics boundary,
and Search Console access gates, see
[`docs/ANALYTICS-SEARCH.md`](docs/ANALYTICS-SEARCH.md).
