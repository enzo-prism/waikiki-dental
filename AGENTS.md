<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Waikiki Dental

Marketing site for Dr. Michael Narodovich's Waikiki Dental practice (Roseville, CA). Next.js 16 App Router, React 19, Tailwind v4, npm, Node 24.

This site is live at https://waikikidental.com/ in Vercel project `waikiki-dental-preview`.

Sibling practice site: `enzo-prism/sacramento-dental-medicine-redesign`. Do not mix copy, phone numbers, hours, or brand tokens between the two.

## Source of truth

- Content, hours, services, doctor bio, CTAs: `src/lib/site.ts`
- Design tokens: `src/app/globals.css`
- Header / footer / mobile Request+Call bar: `src/components/site-chrome.tsx`
- Desktop mega-menu, current-page state, mobile sheet: `src/components/site-nav.tsx`
- Wordmark, hibiscus mark, doctor portrait: `src/components/brand.tsx`
- Appointment booking: Jarvis iframe on `/request-appointment/` (`src/app/request-appointment/page.tsx`)
- Office phone/email on that page: `src/components/appointment-office-contact.tsx`
- Contact form: `src/components/contact-form.tsx`
- Shared Formspree client / endpoint: `src/lib/forms.ts` (`xeajvpnb`) — contact only
- First-touch UTM / click ID / `ad_id`: `src/lib/lead-attribution.ts`
- Form options and privacy copy: `src/lib/site.ts`
- Operations / launch checklist: `docs/OPERATIONS.md`

Service menu (confirmed by the practice in the 2026-09-23 sync): dental bonding is NOT offered, and crowns are traditional two-visit crowns only (`/dental-crowns/`). Never advertise same-day/CEREC crowns or restore bonding. Their old URLs redirect (`next.config.ts`).

Do not invent Google review counts, credentials, insurance lists, or before/after results. `reviewStats` holds Google figures verified on the date in `verifiedOn`; re-verify on the live listing before changing any number.

Scheduling (also in `AGENTS.local.md`): every appointment CTA stays on-site at `/request-appointment/`, which embeds the practice’s Jarvis scheduler. Phone and email sit beside/below the iframe. Do not add a second booking system or restore the retired on-site request form.

## Conversion chrome

Keep one coral verb. Do not add a third solid CTA.

| Intent | Control | Where it lives |
| --- | --- | --- |
| Request a visit | Coral **Request Appointment** → `/request-appointment/` | Header (`lg+`), sticky mobile bar, navy homepage appointment card, interior `BookStrip` |
| Talk to the office | Outline **Call or text** | Hero (`lg+`), mobile bar, interiors |
| General question | Contact form | Contact and office pages only — not the homepage |

Homepage `VisitPanel` must use `showForm={false}` (navy appointment card). Do not stack `BookStrip` on home; the mobile bar already covers Request/Call below `lg`. PNG wordmark (`BrandLogo`) is cream-only; navy surfaces use `WordmarkLockup`.

## Imagery

Every image is either real photography of this practice (Dr. Mike's portrait, the team, the office) or original abstract art. Never add AI-generated or stock people, patients, or treatment rooms. The "Tide" artwork (homepage hero, IV sedation hero, share card) is rendered by `scripts/generate-abstract-art.py` into `public/media/art/` and `public/social/`; play loops only through `AmbientVideo`, which keeps the poster for reduced-motion/data-saver visitors and a visible pause button. Provenance: `docs/MEDIA-PROVENANCE.md`.

## Seasonal layer (December)

Small, optional delight on top of the design system. The homepage hero is the one exception: in season it becomes a full night scene, at Enzo's request (2026-10-07). Everywhere else it stays decoration, never a re-theme. The current layer is a Hawaiian Christmas, "Mele Kalikimaka" (`christmas-2026`, November 27 – December 31 on the practice's America/Los_Angeles calendar), configured in `src/lib/seasonal.ts`. `halloween-2026` stays there as history (its art was removed).

- **Gating:** an inline `<head>` script (`SeasonScript`, `src/components/seasonal.tsx`) sets `<html data-wd-season="christmas">` before first paint while the season is in range, so it switches on and off without a redeploy and never flashes or shifts layout. It also sets `data-wd-season-calm` for reduced-motion or Save-Data visitors, and all seasonal motion in CSS is gated on `:not([data-wd-season-calm])` inside `prefers-reduced-motion: no-preference`. All seasonal CSS (end of `globals.css`) is keyed off the attribute, so nothing renders out of season. Set `activeSeason` to `null` to ship no script at all.
- **Preview / opt-out:** `?season=christmas` previews it for the rest of the tab session (even out of season), `?season=off` keeps it off in that browser, `?season=auto` resets.
- **Inventory:** the homepage hero turns to a twilight sky (stars, `HeroShoreline`: Diamond Head, Waikiki's hotel windows and sunset glints on the water; `HeroSky`: a crescent moon at dusk and night) and swaps the Tide art for `ChristmasHeroScene`: a palm tree wrapped in lights with frond baubles and a gold-foil star that ignites once, a string of lights, and the real team photo ("Mele Kalikimaka!") and Dr. Mike's headshot as Polaroids clipped to the string, plus a Santa-hat tooth and a plumeria gift sticker. Below `lg` the scene sits under the copy, so phones also get `PhoneHeroCanopy` in the hero's top padding and empty top-right corner: a light strand along the top edge, plugged into the pause control, tied off at a palm (star, baubles, wound lights) that leans in from the right edge. The greeting chip (`SeasonGreetingChip`) sets its greeting in Fraunces italic gold foil with one sheen; the headline underline turns coral and draws itself in. Plumeria petals, gold glints and dust drift through the hero in three depths (`SeasonAmbience`: 36 particles on desktop, 18 on phones, CSS-only, paused off screen or in a hidden tab). The team photo gets a lei garland whose bulbs light when scrolled into view (`TeamGarland`, `SeasonPlay`); the footer gets a foil "Mele Kalikimaka & Hauʻoli Makahiki Hou" band (`SeasonalFooterGreeting`); the SVG favicon becomes a poinsettia (`SeasonalFavicon`); and the 404 page shows the Santa tooth over the night Tide. The headline, copy, CTAs, and rating card are otherwise unchanged.
- **Lighting:** one light direction per scene: moonlight from the upper left, the sunset warming lower-right edges. Bulbs have a hot core, a coloured body and a pre-rendered additive halo (gradients with `mix-blend-mode: screen`, never a live blur); the Polaroids catch coloured pools from the bulbs above them and sit in a soft night shade after dark; baubles have a specular hotspot, a sky reflection and a coral rim light; fronds use three greens with a lit top edge.
- **December arc:** the head script also sets `data-wd-phase` (`advent` Nov 27–Dec 23, `eve` Dec 24–25, `newyear` Dec 26–31) and `data-wd-daypart` (`dusk` from 30 minutes before to 30 after Roseville's sunset, a per-week table in `christmas2026.sun`; `night` after that and before sunrise; otherwise `day`), and re-checks every 10 minutes. Night and dusk bring up the halos, light pools, stars, hotel windows and the moon; day softens them and lifts the sky toward blue hour. On Christmas Eve the chip reads "Merry Christmas" and, once per session on the homepage (not paused, not calm), a sleigh crosses the moon and every bulb chases once (`data-wd-eve-moment`). In the New Year week the chip and footer switch to New Year greetings and some desktop petals turn into gold confetti (phones keep tiny glints so nothing reads across the text). Preview with `?season=christmas&phase=eve|newyear` and `&daypart=day|dusk|night` (ignored when the season is off).
- **Pause and taps:** looping ambience (twinkling halos, drifting petals, the star's slow rays) runs only under a visible "Pause holiday animations" star button (`SeasonPauseButton`, `aria-pressed`, remembered in localStorage `wd-season-paused` and restored by the head script as `data-wd-season-paused`). It is hidden, with nothing looping, for reduced-motion and Save-Data visitors. Tapping a bulb plucks its strand, the palm crown flares the star and swings the baubles, the Polaroids swing, the tooth waves and the gift hops (`SeasonPokes`): invisible 32px+ hit areas on `aria-hidden` art, never over links, buttons, fields or the phone bar.
- **Never decorate** CTAs, the phone number, ratings or reviews, forms, `/request-appointment/`, contact, `/dental-emergencies/`, `/iv-sedation/`, or privacy pages. Those routes render `<SeasonQuiet />`, which hides the footer greeting. Keep the tone friendly for anxious patients: no candy-shaming copy, no religious claims beyond a holiday greeting.
- **Rules:** decorative art is `aria-hidden`, never shifts layout (absolutely positioned, or in flow only when revealed before first paint, like the 404 art and footer band), uses `pointer-events: none` (except the small tap targets), and animates only `transform`/`opacity`/`clip-path`. Motion follows `isAmbientMotionAllowed()` (reduced motion, Save-Data, and the artwork pause button all suppress it), below-the-fold pieces wait for IntersectionObserver, every one-off animation ends within 5 seconds, and anything that loops stops under the hero's pause button (WCAG 2.2.2). The `--wd-xmas-*` tokens are for seasonal art only. Art is original (procedural or hand-drawn SVG), never AI or stock.
- **Tests:** `src/lib/seasonal.test.ts` runs the real head script against a fake browser at the Pacific-time boundaries (Nov 27, Dec 24, Dec 26 and Jan 1 local midnight, and the dusk window edges), plus the 10-minute re-check, phase/daypart previews, the Eve moment, the pause flag, preview, opt-out, blocked storage, and the calm flag.

## Commands

```bash
npm ci
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

No local env is required to run the site. `.env.example` documents
`NEXT_PUBLIC_FORMSPREE_CONTACT_ENDPOINT` for an optional dedicated contact form.

## Cursor Cloud specific instructions

- Install is `npm ci`. Dev server is already started in the `dev` terminal on port 3000.
- After UI or content changes, run `npm run lint` and `npm run build`. Open http://localhost:3000 and click through Home, Services, Doctor, and Request Appointment.
- Do **not** submit the live Formspree contact form from cloud unless the user explicitly asks for a clinic-approved test. On `/request-appointment/`, confirm Jarvis loads and the office phone/email links work; do not complete a Jarvis booking unless asked.
- Preserve `waikikidental.com` as the canonical production domain and verify it after every release.
- Positioning: IV sedation and higher-ticket care, not general-dentistry volume. Do not add “new patient specials” or high-volume SEO copy that fights that brief.
- Secrets belong in the Cloud Agents dashboard, not committed `.env` files. Form IDs in `NEXT_PUBLIC_*` are public; never commit Formspree account tokens.
- Verify the Git-triggered production deployment after each `main` push. If it does not start, use `npx vercel deploy --prod --yes` from an authenticated CLI. `VERCEL_TOKEN` (if used) belongs in Cloud Agent secrets, not the repo. Confirm `target: production`, `Ready`, and the public `https://waikikidental.com/` readback before calling a release complete.
