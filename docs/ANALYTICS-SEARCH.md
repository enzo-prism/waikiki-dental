# Analytics and search operations

## December 22, 2026 search and answer-engine pass

Search Console, November 23–December 20 (Web): 144 clicks, about 21,300 impressions, average position 14.9. The separate generative AI report showed 41 clicks and about 5,380 impressions, rising from about December 11, after the December 9 guides went live. The most-shown pages there were tooth pain after a crown, temporary crown fell off, swollen gum, IV sedation recovery and cracked tooth.

Baseline for the queries this release targets (same dates, 0 clicks each):

| Query | Impressions | Average position |
| --- | ---: | ---: |
| teeth whitening roseville | 336 | 23.8 |
| invisalign roseville | 242 | 12.8 |
| emergency dentist roseville | 235 | 9.2 |
| dental implants roseville | 164 | 16.2 |
| dental crowns roseville | 156 | 15.1 |
| dentist in roseville | 141 | 25.0 |
| sedation dentistry roseville | 118 | 25.0 |
| porcelain veneers roseville | 97 | 22.2 |
| emergency orthodontist near me | 92 | 6.3 |

- The seven main treatment pages now open their care guide with a quick answer and a table. Service headings end in "Roseville, CA".
- **Listing test:** the Invisalign and crown titles and descriptions are unchanged, but both pages gained a quick answer, a table and a new heading on December 22. Treat that as a content change when reading the December 1 test.
- The homepage title now leads with "Roseville Dentist". Its description and heading are unchanged.
- Four guides were added: permanent crown fell off, broken bracket or poking wire, teeth whitening options, and veneers vs. crowns.
- `reviewedOn` in `src/lib/patient-guides.ts` controls the "Reviewed by" line and the `reviewedBy` markup. The four new guides do not have it, and neither do the temporary crown and pain-after-crown guides, which gained new answers on December 22. Add the date only after Dr. Narodovich has reviewed the guide. The other 18 keep the dates they already displayed.
- After release: submit the sitemap again, run `scripts/ping-indexnow.mjs`, and compare 28 full days against the table above.

## December 9, 2026 search and booking follow-up

- Google downloaded the 60-URL sitemap at 10:19 a.m. Pacific and reported Success. The initial URL inspections showed 29 indexed, 17 discovered, 13 unknown and one crawled but unindexed. Google queued the guides index, tools index and traditional braces for priority crawling. Recheck these in 7–14 days.
- The service pages now link directly to the patient guides. The Invisalign and crown titles and descriptions remain unchanged. Their visible cost answers and internal links changed December 9, so account for that when interpreting the December 1 test. The emergency description now directs callers to ask about the next opening.
- The sitemap uses individual route dates. When a page changes substantially, update its entry in src/app/sitemap.ts or the corresponding guide or tool record. Updating the site-wide text index no longer changes every sitemap date.
- The Jarvis frame loads eagerly. A slow load changes the status after eight seconds. Phone and text help remain available even if the frame fails. Frame load is neither a booking start nor a completed appointment. Only first focus counts as a start, and Jarvis remains the source for completed bookings.

## December 9, 2026 SEO & AEO v2 expansion

- The November 24 Invisalign and crown search titles and descriptions remain untouched for the active December 1 listing test.
- New routes preserve the privacy-reduced grouping boundary in `src/lib/analytics.ts` (verified by `src/lib/analytics.test.ts`):
  - `/tools/` and `/tools/*` report as `/education` with zero query params and zero client quiz/tool inputs sent to GA4, Vercel Analytics, or any server.
  - All 10 regional and demographic pages (`/granite-bay-dentist/`, `/rocklin-dentist/`, `/lincoln-dentist/`, `/sun-city-roseville-dentist/`, `/west-roseville-dentist/`, `/folsom-sedation-dentist/`, `/citrus-heights-dentist/`, `/loomis-dentist/`, `/el-dorado-hills-dentist/`, `/auburn-sedation-dentist/`) report as `/practice`.
  - `/guides/` and all 20 `/guides/*` routes report as `/education`.
- Sitemap expanded from 33 to **60 canonical URLs** with per-route `lastModified` dates (`siteLastUpdated = "2026-12-09"`).
- Added `/llms-full.txt`, explicit AI search crawler allowlist in `/robots.txt`, and IndexNow key (`public/8f4a9c2e7b1d4e6f9a0c3b5d8e2f1a4c.txt`) + post-deploy ping script (`scripts/ping-indexnow.mjs`) for Bing / ChatGPT Search discovery. Google processed the expanded sitemap on December 9.

## December 7, 2026 SEO expansion & privacy-grouping update

- The November 24 Invisalign and crown search titles and descriptions remain held steady for the active December 1 listing test.
- New routes added in the December 7 expansion follow the existing privacy boundary in `src/lib/analytics.ts` (covered by `src/lib/analytics.test.ts`):
  - `/guides/` and `/guides/*` report as `/education`.
  - `/granite-bay-dentist/`, `/rocklin-dentist/`, and `/lincoln-dentist/` report as `/practice`.
  - `/oral-sedation/` reports as `/services`.
- Sitemap expanded from 22 to 33 canonical URLs (`siteLastUpdated = "2026-12-07"`). After production deployment, re-submit `https://waikikidental.com/sitemap.xml` in Search Console (`sc-domain:waikikidental.com`) and monitor indexing for `/oral-sedation/`, `/guides/`, and the three surrounding-city pages.

## December 1, 2026 search and answer-engine checks

For this listing test, hold the November 24 Invisalign and crown titles and descriptions steady. On December 1 the live Invisalign title was “Roseville Invisalign: Cost & Consultation | Waikiki Dental.” The crowns title promised two visits. Google's last recorded crawls (UTC) were September 2 for Invisalign, November 6 for crowns, November 12 for implants and November 25 for sedation. These are index inspection dates. Search results can display different wording.

Final Google Web Search for November 2–29 returned 82 clicks from 5,591 impressions. October 5–November 1 returned 101 from 6,247. Exact page/query rows for the November period:

| Page | Query | Clicks | Impressions | Average position |
| --- | --- | ---: | ---: | ---: |
| Invisalign | invisalign roseville | 0 | 173 | 6.0 |
| Crowns | dental crowns roseville | 0 | 126 | 5.9 |
| Current sedation | sedation dentistry roseville | 0 | 68 | 35.3 |
| Legacy sedation | sedation dentistry roseville | 0 | 99 | 6.1 |
| Implants | roseville dental implants | 0 | 113 | 15.4 |

Use Search Console URL Inspection to record the first observed crawl after a page changes. Use the Pacific reporting day for the crawl and exclude that partial day. Compare the next 28 full finalized days against the 28 days preceding it. Filter the Performance report to the exact page and query. Record clicks, impressions, CTR and average position. If position or device mix changed substantially, flag it before attributing a CTR change to copy. Keep the second listing test on hold while evaluating the first.

### AI answers and patient outcomes

Use the same wording in fresh search-enabled sessions during each monthly review. Record date, engine, exact question, whether Waikiki was named, the actual cited URL and any inaccurate claim. Keep one observation per engine and question.

| Question | Initial observation on December 1 |
| --- | --- |
| Which West Roseville dentist offers IV sedation for anxious adults? | Google AI Mode named Waikiki and cited the canonical sedation page. It described a consultation with Dr. Narodovich. This was a single pre-release observation. |
| Where does Waikiki Dental do the consultation and placement for a dental implant? | Google AI Mode cited the implant page and claimed all stages happen in-house with an oral surgeon on staff. Neither claim was verified. The consultation is in Roseville. Recheck the answer after the updated page is crawled. |
| How do I book an IV sedation consultation at Waikiki Dental in Roseville? | Google AI Mode cited the sedation page and gave the correct phone/text number, then also suggested submitting a preferred date online. The office arranges sedation consultations directly by phone or text. Recheck after recrawl. |

GA4 property 552428635 reported 3 ChatGPT and 1 Gemini sessions for November 2–29, with no recorded contact or booking-start events for either source. In GA4 Traffic acquisition, inspect Session source / medium for AI referrals, then use the same dates and dimension in Events to check phone, SMS, contact-form and Jarvis-start activity. Organic Search recorded 9 phone taps, 17 Jarvis starts and 1 accepted form event. Use the front desk's aggregate accepted and attended consultations from the office appointment record for outcomes in the existing Waikiki dashboard. Leave missing totals and unknown acquisition sources explicitly unknown.

Google Maps publicly displayed the tagged HTTPS apex homepage on December 1. The primary booking button led to Jarvis. Maps also exposed a separate Dentrix appointment link. Confirm the office's intended booking providers before changing that secondary listing.

## November 24, 2026 Roseville organic search baseline

Final Google Web Search data for October 26–November 22 recorded 83 clicks from 5,508 impressions (1.51% CTR). September 28–October 25 recorded 107 clicks from 7,422 impressions (1.44% CTR). Exact page rows for the later period:

| Landing page | Clicks | Impressions | Average position |
| --- | ---: | ---: | ---: |
| `/roseville-invisalign/` | 0 | 611 | 7.9 |
| `/dental-crowns/` | 1 | 425 | 7.8 |
| `/iv-sedation/` | 0 | 189 | 43.1 |
| `/iv-sedation-roseville/` (legacy) | 0 | 965 | 27.5 |
| `/roseville-dental-implants/` | 0 | 264 | 20.3 |
| `/dental-emergencies/` | 0 | 535 | 16.7 |

Use the existing Waikiki practice dashboard for the December 2 check. Record the first Google crawl of each updated page, then compare 28 full days after that crawl with the preceding 28. Check clicks and CTR for the same nonbranded page/query pairs at comparable positions, including “invisalign roseville,” “sedation dentistry roseville,” “roseville dental implants” and “emergency dentist roseville.” Page/query impressions can overlap between old and new URLs.

GA4 Organic Search recorded 12 Jarvis starts, 5 phone taps and 1 accepted contact form over the baseline. The front desk arranges sedation by phone/text. Reconcile those inquiries against accepted and attended consultations using aggregate office counts. Keep unknown sources unassigned. The dashboard already distinguishes website contact activity from office-confirmed outcomes.

On November 24 the managed Business Profile showed matching regular hours, address and phone, a direct Jarvis booking link, and a website link to the old HTTP www address. A canonical HTTPS homepage link tagged `utm_source=google&utm_medium=organic&utm_campaign=gbp` was submitted for review. The service editor showed the corrected two-visit crown entry after saving. Google displayed 4.9 from 444 reviews. The site's August 24 analysis covers the 426 reviews available on that date. Thanksgiving hours, urgent-call routing and case-specific implant referral roles await office confirmation.

## November 6, 2026 verified account update

Native Google API access is working for `enzo@design-prism.com`, with Owner access to `sc-domain:waikikidental.com`. This supersedes older access limitations below. URL Inspection reports `/iv-sedation/` indexed with the intended canonical. Resubmit and read back `https://waikikidental.com/sitemap.xml` after release; monitor canonical migration from legacy http/www URLs without changing established relevant redirects. October 7–November 3: 101 clicks and 6,017 impressions. These pre-release data do not establish uplift.

GA4 property `552428635`: `phone_click`, `email_click`, and `generate_lead` were created and read back as key events with ONCE_PER_EVENT counting and no revenue values. Existing purchase/qualification events were preserved. The additional placement-specific contact events and `jarvis_booking_start` were not marked as key events. A phone/email click is contact intent, a successful accepted request is a lead, and scheduler engagement is not a completed booking. Completed appointments require Jarvis reporting. No Ads import or bidding setting was changed.

The historical implementation notes below remain useful; the dated update above controls where account access differs.


Last verified: September 1, 2026 (attribution and conversion changes:
November 3, 2026, pending account-side setup below)

This document separates code readiness from account-side enablement. A package,
resource ID, DNS token, or successful build is not proof that traffic is being
collected.

## Vercel Web Analytics

`@vercel/analytics` is installed and `SiteAnalytics` is mounted only when
`VERCEL_WEB_ANALYTICS_ENABLED=true`. The `beforeSend` boundary:

- removes query strings and URL fragments;
- groups service pages as `/services`, practice pages as `/practice`, blog
  pages as `/education`, and contact/appointment pages as `/conversion`;
- keeps the public `/reviews` aggregate;
- excludes `/privacy-practices`; and
- never sends form values, contact details, treatment reasons, UTM values, or
  click IDs as custom events;
- allowlists two named clicks, `Phone Click` and `Email Click`, with no
  properties. They fire from every `tel:` and `mailto:` link on the site
  (header, mobile bar, heroes, interiors, footer, appointment page) through
  one capture-phase listener, `ContactClickTracker`.

The Vercel project currently has an analytics resource ID, but its Web Analytics
feature is disabled. Vercel CLI classifies enabling it on this Pro team as a
paid action that requires an interactive owner confirmation. Do not set the env
flag until that feature is enabled. After approval:

```bash
vercel project web-analytics enable waikiki-dental-preview --scope enzo-design-prisms-projects
vercel env add VERCEL_WEB_ANALYTICS_ENABLED production --scope enzo-design-prisms-projects
```

Redeploy after setting the variable. Verify `/_vercel/insights/script.js` is
200, one sanitized page-view request is accepted, and the project API reports
`features.webAnalytics: true`. Verify real dashboard/API data later; an empty
new resource immediately after release is expected.

Speed Insights is a separate Vercel product. It is not enabled because Vercel
currently prices it at $10 per project per month on Pro. Do not enable it
without a separate spend approval.

## Google Analytics 4

The authorized GA4 property is `552428635`; its production web stream is
`15554484040` with measurement ID `G-BKCF5MR0YN`. The root layout initializes it
only on `waikikidental.com` and `www.waikikidental.com`, so local, preview, and
generated Vercel URLs cannot contaminate production data.

The landing `page_view` sets a fixed `ai_referrer` event parameter when
`document.referrer`'s host is one of `chatgpt.com` (including `chat.openai.com`),
`perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com`, `claude.ai`, or
`you.com`. The value is the canonical host label only — never a path or query.
Route-change hits and tag-wide `config`/`set` fields do not include it. Creating
a GA4 custom channel group named **AI referrals** that matches those sources is
an account-side step; the website cannot create it.


The implementation disables GA's automatic initial page view and sends a
privacy-reduced manual page view on each public route change. It:

- removes query strings and URL fragments, except that the **landing hit** of a
  page load keeps the campaign parameters GA4 needs for attribution:
  `utm_source`, `utm_medium`, `utm_campaign`, `utm_id`, and the Google Ads
  click IDs `gclid`, `gbraid`, and `wbraid` (values capped at 256 characters).
  `utm_term`, `utm_content`, `fbclid`, and every other parameter are dropped;
- groups appointment and contact routes as `/conversion`;
- reports testimonials as `/reviews`, practice pages as `/practice`, blog
  articles as `/education`, and treatment pages as `/services`;
- excludes `/privacy-practices`;
- sends the referring site's **origin only** (for example
  `https://www.google.com/`) on the landing hit, and an empty referrer on
  later route changes and for internal or `www`/apex self-referrals;
- sets the grouped `page_location`, fixed `page_title`, and an empty referrer
  with `gtag("set")` before initial configuration and every page view.
  Keep page fields out of `config` so route changes take effect. This way,
  automatic hits (such as `user_engagement`) and custom events never carry the
  raw URL, query parameters, the landing referrer, or treatment page titles.
  The campaign parameters and referrer origin go only on the landing
  `page_view` event itself; and
- disables Google Signals and ad-personalization signals.

### Why GA4 reported almost every visit as Direct

Until November 2026 every hit, including the first one, carried an empty
`page_referrer` and a `page_location` with no query string. GA4 attributes a
session from its first hit's referrer and campaign parameters, so Google
search, Google Business Profile, ads, and referral visits were all filed under
`(direct) / (none)`. The landing-hit exception above restores attribution
while the page path stays grouped (`/services`, never the treatment page) and
the search terms stay out. Historic data cannot be re-attributed; compare
channel reports from the deploy date onward.

### Conversions

Phone and email clicks reach GA4 as `phone_click` and `email_click` (GA4
event names cannot contain spaces, so the Vercel display names are not
reused), with no parameters. They count as conversions only after they are
marked as **Key Events** in the GA4 property.

The `scheduler_link_click` event measures clicks to the appointment page from
elsewhere on the site. On December 18, 2026, the office switched from the
embedded calendar to staff confirmation. Treat `jarvis_booking_start` as
historical. The request page records `appointment_request_view` (including
direct arrivals), `appointment_request_start` once per form, and
`appointment_request_error` for each unconfirmed send. On acceptance,
`appointment_request_sent` identifies the appointment subset of
`generate_lead` even without a registered form type dimension. Keep these
milestones outside key events and never add sent requests to total leads.
Compare accepted forms with the reviewed Formspree inbox. Only the office can verify confirmed appointments
and attended visits. Direct call, text and email clicks remain separate.

### Account-side steps (owner only, not done in code)

1. GA4 Admin > Events: once `phone_click` and `email_click` appear (after the
   release and a test click), mark both as Key Events.
2. GA4 Admin > Data streams > Configure tag settings > List unwanted
   referrals: review any financing domain
   (for example CareCredit) in case they ever send a visitor back to the
   site, so a return trip is not counted as a new referral session. The site
   already drops `waikikidental.com` and `www.waikikidental.com` referrers.
3. If Google Ads is used: link the GA4 property to the Ads account, keep
   auto-tagging on, and import the two Key Events as conversion actions (or
   use Google forwarding numbers for real call counts).
4. Tag Google Business Profile links with `utm_source=google`,
   `utm_medium=organic`, `utm_campaign=gbp` so map listing visits are
   separable from web search.
5. Reconcile weekly request totals with office-confirmed appointments.

The production Content-Security-Policy in `next.config.ts` allows GA4 script
and collection origins (`www.googletagmanager.com`, `*.google-analytics.com`,
`*.analytics.google.com`, and `www.google.com`, which GA4 also beacons to).
If GA or Formspree endpoints change, update the CSP and
`src/lib/next-config-headers.test.ts` together, then confirm there are no
CSP violations in the browser console on `waikikidental.com`.

Do not add form values, names, email addresses, phone numbers, treatment or
appointment reasons, notes, `utm_term`/`utm_content`, other query parameters,
or user IDs to GA4, and do not send campaign parameters on any hit but the
landing hit. The only custom events besides grouped page views are
the four request milestones above, `phone_click`, `sms_click`,
`scheduler_link_click` and `email_click` from `trackAllowedEvent` in
`src/lib/analytics.ts` (event name only, no properties), and `generate_lead`
from `trackGenerateLead` after an accepted Formspree response
(`form_type` of `contact` or `appointment_request` and the grouped `page_path` only). Formspree remains
the contact-form source of truth.

The stream's Enhanced Measurement settings were verified on September 1, 2026.
**Page views** is the only active measurement, and **Page changes based on
browser history events** is off. Scrolls, outbound clicks, site search, form
interactions, video engagement, and file downloads are off. The application
owns route-change page views; this avoids double-counting and prevents automatic
events from bypassing the redaction boundary. Use Realtime or DebugView to
confirm one grouped page view per navigation and no event on
`/privacy-practices`.

The Analytics Data API identity does not currently have access to the new
property, so automated dashboard readback requires Viewer access to be granted
on that property. Site-side collection does not depend on that API permission.

## Google Search Console

The domain property `sc-domain:waikikidental.com` exists, and the public DNS
zone contains a Google verification TXT record. The connected
`enzo@design-prism.com` identity is nevertheless `siteUnverifiedUser`; sitemap
and URL Inspection API calls return 403. Preserve the existing TXT record.

An owner must verify this Google identity (or grant it Owner/Full access) before
submitting `https://waikikidental.com/sitemap.xml`. After access is confirmed,
submit the sitemap and inspect the canonical homepage, practice, services,
reviews, contact, and appointment routes. The public code already provides
route canonicals, an indexable `robots.txt`, and sitemap while preview deploys
remain noindex.

## Old www addresses

The pre-redesign site lived on `www.waikikidental.com`, and Search Console
still credits some clicks to those URLs. `siteRedirects()` in `next.config.ts`
sends every www URL to its final page on `https://waikikidental.com` in one
hop: each legacy path has a www twin that points at the legacy rule's final
destination, and every other www page keeps its path and gains the trailing
slash in the same hop. `src/lib/next-config-redirects.test.ts` checks this,
and that no legacy rule points at another redirect.

These rules only run if Vercel lets the request reach the deployment. If the
project's Domains settings redirect `www.waikikidental.com` to the apex, that
domain-level redirect runs first and keeps the old path, so an old www URL
still takes two hops (www to apex, then apex legacy rule). To get one hop, the
www domain must be connected to Production **without** a redirect. That is an
account setting; change it only with the owner's approval and then verify:

```bash
curl -sI https://www.waikikidental.com/invisalign/   # 308 -> https://waikikidental.com/roseville-invisalign/
curl -sI https://www.waikikidental.com/dental-crowns/ # 308 -> https://waikikidental.com/dental-crowns/
```

Two hops remain by design: `http://` requests get Vercel's HTTPS upgrade
first, and a slashless URL gets Next's trailing-slash redirect before any
custom rule (see `PROJECT-STATUS.md`, known issue 5).

