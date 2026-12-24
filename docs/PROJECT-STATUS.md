# Project status

Last reviewed: December 24, 2026

## Current production baseline

- Production: <https://waikikidental.com/>
- Source of truth: GitHub `main`
- December 22 search pass: quick answers and tables on the seven main treatment pages, four new guides (24 total, 64 sitemap URLs), homepage questions, topic-based guide links, and separate review and update dates for guides. Query baselines are in `ANALYTICS-SEARCH.md`.
- December 9 baseline: SEO & AEO v2 expansion (60 sitemap URLs: 5 privacy-safe browser-only interactive patient planning tools under `/tools/`, 10 Placer & Greater Sacramento regional/demographic landing pages, 20 table-backed clinical AEO guides under `/guides/` with answer-first quick answers and `MedicalWebPage` + `SpeakableSpecification` schema, `/llms-full.txt` full Markdown corpus, explicit AI crawler allowlist in `robots.txt`, IndexNow verification + ping script, and live-verified Wikidata Q-IDs fixing 5 prior mismatches). Invisalign and crown listing titles/descriptions remain held steady for the active December 1 listing test.
- December 7 baseline: Organic SEO & local footprint expansion (33 sitemap URLs: `/oral-sedation/`, 3 South Placer surrounding-city pages, `/guides/` + 6 clinical patient guides, entity disambiguation, homepage SVG payload reduction, footer heading hierarchy cleanup, and first-party photography on service/office pages).
- November 23 baseline: IV sedation consultation requests use the Roseville office phone/text route (PR #27). PRs #24–26 added service guides, estimates, FAQ markup and search attribution.
- Earlier seasonal release: October 7, 2026 (PR #8 `d31ed92`)
- Earlier releases: lab-made crown copy and service-menu guard test (PR #7
  `cdc35c0`, October 6); audit fixes (`43dfcbe`, September 24); service-menu
  release (`932e7ef`, September 23)
- Public-domain launch baseline: `6772636` (September 1, 2026)
- Vercel project: `waikiki-dental-preview`
- Scheduling: every appointment CTA remains on-site at
  `/request-appointment/`; no legacy booking-system links are permitted

## December 24, 2026 second design review (pending release)

- Read every page template by eye at phone, tablet, laptop and wide sizes, and checked every page in Firefox 136, Chromium and WebKitGTK. No physical phone was used.
- Contact form errors now appear beside the field to fix and move focus there. Text fields show one focus ring.
- Fixed footer hours breaking mid-word on tablets turned sideways (1024px).
- Phone numbers, hours, dates, suite numbers and names stay on one line (`src/components/keep-together.tsx`); headings balance and paragraphs avoid one-word last lines.
- Rebalanced uneven sections (homepage visit panel, IV sedation, doctor page, services hub, odd last cards), gave each service its own icon, redrew the small hibiscus mark, and enlarged small touch targets.
- Printed pages use dark text on white without the fixed phone bar.
- Covered by `e2e/layout.spec.ts`.

## December 22, 2026 design review (PR #36)

- Checked every page from 280px to 2560px in Chromium and at 447px, 820px and 1280px in WebKitGTK (Safari's engine), with the seasonal layer on and off. Firefox was not run.
- Fixed contact form alignment and padding, two-line buttons, comparison tables on phones, the phone menu on short and sideways screens, disclosure chevrons, review card spacing, stretched homepage and IV sedation panels, and the seasonal palm covering the greeting below 360px.
- Layout regressions are covered by `e2e/layout.spec.ts`.

## December 9, 2026 SEO & AEO v2 release

- **Expanded indexable footprint (33 → 60 sitemap URLs):**
  - Added `/tools/` hub and 5 privacy-safe, 100% client-side interactive patient tools in `src/lib/patient-tools.ts` and `src/components/patient-tools-interactive.tsx` (MDAS dental anxiety quiz, California dental sedation permit verifier & pre-visit checklist, ADA-grounded dental emergency triage checker, restorative/cosmetic treatment comparison matrix, and returning-patient visit roadmap) with `MedicalWebPage` + `WebApplication` + `SpeakableSpecification` + `FAQPage` markup and zero PHI transmitted.
  - Expanded surrounding-city & demographic landing pages in `src/lib/local-areas.ts` from 3 to 10: added `/sun-city-roseville-dentist/`, `/west-roseville-dentist/`, `/folsom-sedation-dentist/`, `/citrus-heights-dentist/`, `/loomis-dentist/`, `/el-dorado-hills-dentist/`, and `/auburn-sedation-dentist/`.
  - Expanded `/guides/` from 6 to 20 Dr. Narodovich-reviewed clinical AEO guides in `src/lib/patient-guides.ts` across Sedation & Anxiety, Dental Anxiety, Implants & Sedation, Restorative Care, Urgent Care, Estimates & Financing, and Orthodontics & Cosmetics — every guide now includes a 45–60 word BLUF quick-answer box (`data-speakable="quick-answer"`), a responsive semantic HTML comparison/reference table (`AeoDataTable`), `["Article", "MedicalWebPage"]` + `SpeakableSpecification` + verified Wikidata `about` JSON-LD, and dynamic UTC-safe visible dates (`formatIsoDate`).
- **Technical AEO v2 & verified Wikidata entity graph:**
  - Corrected 5 inaccurate Wikidata Q-IDs in `src/lib/site.ts` and expanded `serviceAreaEntities` (12 verified Placer/Sacramento city & county Q-IDs) and `medicalEntities` (11 verified clinical concept Q-IDs), all verified directly against Wikidata/Wikipedia APIs.
  - Upgraded `DoctorPage` `Person` JSON-LD with verified Wikidata `alumniOf` links (Ohio State `Q309331`, Temple `Q1420239`) and `affiliation` links to Roseville Dental Academy and Sacramento Dental Medicine; upgraded `ServiceJsonLd` to `["Service", "MedicalProcedure"]` with Wikidata `about`.
  - Added `/llms-full.txt` (`src/app/llms-full.txt/route.ts`) full plain-Markdown corpus alongside updated `/llms.txt`, explicit AI crawler allowlist in `src/app/robots.ts` (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `Bingbot`), per-route `lastModified` dates in `src/app/sitemap.ts`, and IndexNow verification key + submission script (`scripts/ping-indexnow.mjs`).
- **Privacy boundary & verification:** Mapped `/tools` and `/tools/*` to `/education` and all 10 regional pages to `/practice` in `src/lib/analytics.ts`. Passed 102/102 unit tests, ESLint, TypeScript, 70/70 static Next.js build, and 20/20 Playwright E2E checks (390px and 1280px zero overflow, MDAS local calculation, `/llms.txt` + `/llms-full.txt`).

## December 7, 2026 organic SEO & local footprint release

- **Expanded indexable footprint (22 → 33 sitemap URLs):**
  - Added surrounding-city landing pages in `src/lib/local-areas.ts`: `/granite-bay-dentist/`, `/rocklin-dentist/`, and `/lincoln-dentist/` with Pleasant Grove Blvd driving context, featured local services, `BreadcrumbList` + `FAQPage` markup, and first-party team/clinician photography.
  - Added `/oral-sedation/` (backed by Dr. Narodovich's verified California Dental Board Adult Oral Conscious Sedation Certificate #1628 and Moderate Sedation Permit #44), keeping sedation consultations routed to the Roseville front desk by phone/text.
  - Added `/guides/` and 6 Dr. Narodovich-reviewed patient guides under `/guides/[slug]/` in `src/lib/patient-guides.ts` (`CollectionPage` / `Article` + `BreadcrumbList` + `FAQPage` JSON-LD) covering IV vs. oral sedation, what to expect at an IV sedation visit, returning to the dentist after years away, two-visit lab-made crowns vs. same-day crowns, dental implants with IV sedation, and how implant/sedation written estimates work.
- **Entity disambiguation & schema:** Updated `dentistJsonLd` in `src/lib/site.ts` with `disambiguatingDescription` (Roseville, CA vs. Waikiki, Hawaii), Wikidata-linked `City`/`AdministrativeArea` `areaServed` entities (Roseville, Granite Bay, Rocklin, Lincoln, Placer County) across `Dentist` and `Service` nodes, and the verified Yelp profile in `sameAs`. Self-serving `aggregateRating` remains omitted.
- **On-page SEO, visual proof & internal linking:**
  - Updated the homepage `<h1>` to include `Roseville`, refreshed `/patient-testimonials/` `<h1>` while preserving the verified August 24, 2026 Google figures, expanded `/michael-narodovich-dmd/`, `/orthodontics/`, and `/waikiki-dental-roseville/`, and added query-matched `CareGuide` H2s (keeping Invisalign and crown listing titles/descriptions untouched for the active December listing test).
  - Added first-party practice photography (`DoctorPortrait` and `waikiki-team-2026.webp`, zero stock/AI assets) to clinical service, office, orthodontic, local-area, and guide pages.
  - Rebalanced `RelatedCare` contextual links across services and added footer/hub links to `/guides/`, `/oral-sedation/`, `/orthodontics/`, and the three surrounding-city pages.
  - Converted footer column headings (`Explore`, `Visit`, `Hours`) from `<h2>` to `<p>` for clean heading outlines on all pages.
- **Homepage payload & analytics boundary:** Consolidated `PalmTree` frond paths and `HeroShoreline` window buckets in `src/components/seasonal.tsx` (~40 KB raw HTML reduction on `/` with the December 2026 seasonal theme preserved). Mapped `/guides` and `/guides/*` to `/education` and surrounding-city routes to `/practice` in `src/lib/analytics.ts`. Updated `/llms.txt` and `sitemap.ts` (`siteLastUpdated = "2026-12-07"`).
- **Guard tests:** Added `src/lib/seo-expansion.test.ts`, expanded `src/lib/analytics.test.ts`, and added responsive/overflow E2E coverage in `e2e/care-pages.spec.ts`.

## November 24, 2026 organic search release

- The emergency service page and its fixed mobile bar lead with a call to the office. Regular hours use the Roseville weekday. The full schedule also works without JavaScript. Holiday hours and urgent-call coverage need office confirmation.
- Invisalign search copy and the page introduction cover consultations and estimates. Crown listings describe the temporary crown and second visit. The implant guide explains how to identify the clinician and location for each stage and clarify referrals at consultation. The office has yet to confirm a publishable placement/restoration split.
- New patients can go directly to the current sedation cost section. Existing permanent redirects route former service pages and sedation articles to their matching treatment pages. The sitemap records substantive page changes, including the November 23 sedation booking changes.
- Directions and Dentist markup identify Waikiki Dental’s Google Maps place. The dated August review analysis remains available with an outbound link to current Google reviews.
- The Next.js runtime and matching ESLint configuration are pinned to 16.4.6. See [analytics and search operations](ANALYTICS-SEARCH.md) for the release baseline and office outcome definitions.

## November 20, 2026 SEO/AEO pass (PR #26)

- Answer-first care guides (3 sections, 4 questions, ADA MouthHealthy source) on
  dental crowns, dental emergencies, Invisalign, veneers, teeth whitening, and
  smile makeover, in `src/lib/care-guides.ts`. Those pages went from about 155 to
  480–620 words. The crowns guide answers "same-day crowns?" with "No".
- `FAQPage` JSON-LD (`src/components/faq.tsx`) for every visible question set:
  the eight guides, `/orthodontics/`, and a new "New patient questions" block on
  `/new-patients/` (accepting new patients, Medi-Cal, insurance, payment, forms,
  hours, location, sedation), all built from `site.ts` facts.
- Practice entity graph: the `Dentist` node now carries `logo`, `hasMap`,
  `isAcceptingNewPatients`, `paymentAccepted`, `employee` (Dr. Narodovich's
  `Person` id), `knowsAbout`, and an `OfferCatalog` whose services share `@id`s
  with each page's `Service` node; a `WebSite` node is added.
- `/llms.txt`, generated from `site.ts` and `care-guides.ts`, including a
  "Not offered" list (same-day crowns, bonding, Medi-Cal).
- Specific search listings replace the generic template for veneers, smile
  makeover, braces, cleanings, fillings, and early dental care.
- Guard tests: `src/lib/care-guides.test.ts` and the extended
  `service-seo.test.ts`.

## Shipped experience

- Service menu corrected with the practice (2026-09-23 sync with Dr. Mike and
  Jessica): Dental Crowns (`/dental-crowns/`) added as traditional two-visit
  crowns, and Dental Bonding retired because it is not offered.
  `/dental-bonding/` redirects to the services hub, and the old CEREC URL
  redirects to `/dental-crowns/`. Same-day/CEREC crowns stay unpublished.
- `/request-appointment/` uses Formspree for front desk review, with direct
  call, text and email options. The office confirms each visit.
- Searchable, filterable Google reviews page plus high-homepage rating and
  review-theme proof.
- Corrected button navigation so normal CTA clicks do not jump visitors to the
  footer.
- Updated favicon, Open Graph image, titles, descriptions, footer logo, and
  hero eyebrow brand mark.
- Upscaled Dr. Michael Narodovich portrait.
- Authentic team introduction high on the homepage using current imagery
  published by Waikiki Dental's official Facebook page.

## Media decision record

September 24, 2026: the AI-generated doctor-and-patient image was removed from
the homepage hero, the doctor page, and the share card. Imagery is now real
practice photography plus original abstract artwork ("Tide", with silent
breathing video loops on the homepage and IV sedation heroes). See
`MEDIA-PROVENANCE.md`.

The team photograph and Jessica and Nayeli staff portraits are self-hosted in
`public/media/`. Google Maps contributor images, Yelp reviewer uploads, patient
treatment imagery, and assets with unclear ownership or consent were excluded.
Older Facebook Reels were not embedded because they are dated, watermarked,
vertically framed, and would add third-party scripts and page weight.

See [`MEDIA-PROVENANCE.md`](MEDIA-PROVENANCE.md) for source links and the full
editorial boundary. The media audit and responsive screenshots are in
[`audits/2026-08-25-media-experience/`](audits/2026-08-25-media-experience/).

## Seasonal layer

October 2026: a Halloween layer (a moonlit homepage hero with the real team
and Dr. Mike as Polaroids on a string of lights, a once-per-session bat
fly-by, amber underline draw-in, pumpkin-hibiscus favicon, and a 404
ghost-tooth) switches itself on October 1–31 Pacific and off on November 1
with no redeploy. Preview with `?season=halloween`; opt out with
`?season=off`. Rules and scope are in `AGENTS.md` ("Seasonal layer").

After November 1, 2026, set `activeSeason` to `null` so the dormant head
script stops shipping. Next year needs a new `SeasonalTheme` id and dates
plus a versioned `public/seasonal/<id>/` folder.

## Verification completed

- ESLint passes.
- The Next.js production build passes and prerenders all routes as static HTML.
- The homepage was checked at 320, 390, 768, and 1440 px with no horizontal
  overflow.
- New team images load from the site's own origin and return HTTP 200.
- The team-section appointment CTA opens `/request-appointment/` at the top of
  the page.
- GA4 uses the dedicated Waikiki property and privacy-grouped production route
  tracking documented in `ANALYTICS-SEARCH.md`.
- The linked Vercel project is `waikiki-dental-preview`; production readiness must be
  re-read after every release rather than inferred from a Git push.

## Remaining operational gates

1. Obtain practice approval for continued website reuse of the three social
   images documented in `MEDIA-PROVENANCE.md`.
2. Run one clinic-approved, non-sensitive Formspree delivery test and verify the
   real inbox, recipients, Reply-To behavior, and spam/domain controls.
3. Re-run the form delivery check after any Formspree endpoint or recipient change.
4. Paid Vercel Web Analytics remains held pending its separate spending approval. Search Console Owner access was verified November 6; see `ANALYTICS-SEARCH.md`.

## Known open issues (audit of September 23, 2026)

Found in a full codebase audit. Items 1–4 need the practice; item 5 is
engineering work that is intentionally deferred.

1. **Privacy notice PDF names another office.** `public/privacy-practices.pdf`
   lists the Privacy Officer and complaint contact as 916-727-6453, 4320
   Elverta Rd, Antelope, not the Roseville office. Get a Waikiki-specific
   notice from the practice and replace the file.
2. **No website privacy policy** covering GA cookies, attribution storage,
   and Formspree. Also confirm with the practice whether Formspree needs a
   BAA / HIPAA review for appointment requests.
3. **Resolved November 6: sedation wording and permit evidence.** The service-card phrase now describes monitored IV sedation without implying deep sedation. DCA Moderate Sedation Permit #44 was directly verified; patient-specific administration/monitoring details still require confirmation.
4. **Practice sign-offs still pending:** the clinic-approved Formspree live
   delivery test and approval of the social images (see "Remaining
   operational gates" above).
5. **Legacy URLs without a trailing slash take two redirect hops** (for
   example `/family-dentistry` → `/family-dentistry/` → `/cleanings-exams/`).
   With `trailingSlash: true`, Next unshifts its built-in trailing-slash
   redirect ahead of custom `redirects()` (`lib/load-custom-routes.js`).
   October 7, 2026: slashless twins in `vercel.json` `redirects` were tried on
   a preview deploy (PR #9) and do NOT help: Vercel's Next.js routes still
   apply the trailing-slash redirect first. The only remaining fix is
   `skipTrailingSlashRedirect` plus slash handling in a proxy, which would put
   a function in front of every request on an otherwise fully static site;
   not worth it, since search engines follow both 308s. The same applies to
   slashless old `www` URLs; with a slash they now resolve in one hop
   (`ANALYTICS-SEARCH.md`, "Old www addresses").

### Fixed in the September 24, 2026 audit pass

- Dentist JSON-LD: removed the self-serving `aggregateRating`; added `@id`,
  `image`, `geo`, and `sameAs`; `medicalSpecialty` is the schema.org
  `Dentistry` value; address and opening hours derive from `site` / `hours`.
  Service and orthodontics JSON-LD reference the Dentist by `@id`.
- Review figures on the testimonials page and its metadata derive from
  `reviewStats`; the contact meta description uses `site` phone and address.
- `/family-dentistry/` now 301s to `/cleanings-exams/` like the other
  aliases; aliases are no longer prerendered, the unreachable
  `/dental-blog/[slug]` route was removed (its legacy URL still redirects),
  and unknown slugs 404 via `dynamicParams = false`.
- Security headers in `next.config.ts` (production CSP, `X-Frame-Options`,
  `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader:
  false`) and `X-Robots-Tag: noindex` for every non-production host.
- Sitemap `lastModified` follows `siteLastUpdated` (2026-09-24).
- Testimonials topic cards use `h3` under their `h2` section.
- `vercel.json` installs with `npm ci`.
- Unused exports removed from `src/lib/site.ts`.
- The contact form survives blocked or full browser storage (`safeStorage`)
  and uses `method="post"` so a pre-hydration submit never puts contact
  details in a URL.
- GA automatic hits (e.g. `user_engagement`) now carry only the grouped
  location, fixed title, and empty referrer. The CSP allows GA4 (including
  `www.google.com/g/collect`) and Formspree; verified with zero violations
  against a production build served as `waikikidental.com`.
- `/request-appointment/` is static with a Formspree request and direct office contacts.
- Accessibility: visible two-tone focus outline on every control (≥3:1 on
  cream and navy, survives forced colors); per-field `aria-invalid` /
  `aria-describedby` and error/success focus management on the contact form;
  mobile menu closes on route change and at `lg`, makes the page inert while
  open; mega-menu Escape returns focus; labelled nav landmarks; new-tab cues;
  review filter `role="group"`.
- Mobile bar says **Request Appointment**; Fraunces italic is loaded (no faux
  italic); review topics read "58 mentions of “Dr. Mike”"; the navigation
  scroll manager no longer leaks its reset flag on query-only links.

## Highest-value future media upgrade

Capture a new 20–30 second horizontal office walkthrough showing arrival,
reception, a treatment room, and a natural team welcome. Obtain written website
and advertising usage approval from every recognizable person, retain the
original master outside the repo, and publish an optimized poster plus muted,
captioned web encodes rather than embedding a social-media player.


## November 6 SEO/AEO release

IV sedation and implant pages now have substantial server-rendered decision guides, native question/answer disclosures, practical consultation and estimate questions, ADA sources and provider/visit links. Content is maintained in `src/lib/care-guides.ts` alongside the existing practice source `src/lib/site.ts`; `CareGuide` renders it. No medication, permit, fee or outcome was invented. Implant copy describes long-term replacement with ongoing care rather than a permanent result.

The doctor page includes linked ProfilePage/Person schema, verified Ohio State/Temple education, and identity linkage to the same clinician at Sacramento Dental Medicine. Office and orthodontic hubs are now reachable through the footer. Patient appointment CTAs retain the single on-site Jarvis destination.

Validation: ESLint, TypeScript, 75 unit tests, production build and 13 browser tests passed. Browser checks include 390px/1280px care pages, native FAQ behavior, overflow, no-JavaScript HTML and profile graph. General contact delivery/error/timeout tests use intercepted requests. No live request was sent.

Native Search Console Owner access is now verified. October 7–November 3 baseline: 101 clicks and 6,017 impressions; `/iv-sedation/` is indexed with the intended canonical. GA4 key events were configured and read back (see ANALYTICS-SEARCH.md). Account verification supersedes the older ownership gap; paid Vercel analytics remains separately held.

External follow-up remains: clinical confirmation of IV sedation administration/monitoring and permit details, approved original procedure/office media, Google Business Profile reconciliation through an authorized account, and completed-booking reporting from Jarvis. Do not describe contact intent or iframe engagement as a completed appointment. Evaluate AI citation and answer accuracy using dated prompts and source URLs.

Official DCA records were directly verified November 6: dentist license 57101, Moderate Sedation Permit 44, and Adult Oral Conscious Sedation Certificate 1628 all showed current-active status, with September 30, 2028 expiration. The profile and Person graph now link those records; the sedation page links Permit 44. License/permit verification is resolved. The clinician responsible for each planned visit and the specific service offering still require office confirmation. No private address-of-record details were copied.
