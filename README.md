# Kem Onyema — Portfolio

Custom apps and websites with AI at the core. A fast, accessible sales page
for businesses and startups: custom AI apps & systems, SaaS products & MVPs,
and custom websites.

## Structure

Static site, no build step. Deploys as-is on Vercel.

- `index.html` — the whole page: hero, testimonial strip, problem,
  interactive diagnostic, offers (9 priced packages), preview teaser,
  process, selected builds (Problem → Build → Result), who you'll work
  with, FAQ, final CTA.
- `styles.css` — all styling. Mobile-first, visible focus states,
  `prefers-reduced-motion` respected.
- `script.js` — progressive enhancement only (footer year + the
  three-question diagnostic). The page works without it.

Total size is well under 200 KB. No embedded base64 media, no horizontal
scrolling, no custom cursor. Images and videos should be added as real
files (WebP/poster + lazy loading) so the page stays fast.

## Placeholders needing Kem's input

1. **Booking link** — CTAs currently open a pre-filled email to
   cnokem@gmail.com. Replace with a Cal.com/Calendly link when ready.
2. **Testimonial captions & transcripts** — two videos recovered from
   the old site (Foday Kromah; David) are wired into the trust strip at
   `assets/testimonials/testimonial-1.mp4` / `testimonial-2.mp4` with
   posters and `preload="none"`, and the binary files are on the branch.
   Captions tracks and transcripts still need adding. No invented
   names, quotes or ratings.
3. **Project links & results** — selected builds describe capabilities
   only. Add live links and verified results/metrics when available.

## Notes

- Positioning: custom software with AI built in. CRM/GoHighLevel/A2P
  appears only as integration proof under the AI Business System
  package, not as the headline.
- Pricing (confirmed by Kem 2026-12-28): AI Build Plan from $250
  (3–5 days, credited toward build); Simple Business Website $300 flat
  (3–5 days, up to 5 pages, deployed on their domain, domain/hosting
  purchase excluded); Business Website + AI Starter $500 flat (~1 week,
  everything in Simple plus AI chat assistant, lead capture, booking
  flows, analytics); Startup Launch from $750
  (1–2 weeks); AI Business System from $1,500 (2–4 weeks); SaaS /
  Custom App MVP from $3,500 (4–8 weeks, funded phases); Industry
  SaaS Launch from $5,000 (6–8 weeks); Industry Platform from $10,000
  (8–12 weeks); Care & Optimisation from $250/month. "From" prices;
  final fixed quote after Build Plan/call; phases funded before build;
  third-party/API/hosting/messaging costs excluded.
- Roadmap (later, not built): interactive product preview/configurator
  and demo videos per package so prospects can see what their product
  would look like. The page carries a "Preview your product" teaser
  with an email walkthrough CTA — no demo links yet, do not invent any.
- Portrait: Kem's chosen edit (2026-12-28) — plain sky-blue background,
  jacket recoloured royal blue (he picked sky over yellow/coral/mint/
  plain) — converted to 800×1000 JPEG at `assets/kem-portrait.jpg`,
  used in the hero, the About section and as `og:image` /
  `twitter:image`. Previous denim portrait backed up locally as
  `kem-portrait-old-denim.jpg`. The binary goes on the branch
  separately; the snapshot push is UTF-8 only.
- Design (v4 royal/sky retune 2026-12-28, following v3's modernisation
  after Kem said the denim palette read "a little old"): palette tuned
  to the portrait — royal primary `#1e40d8` (jacket sampled median
  `#10388e`, mean `#1a4195`, brightened for screen), azure `#2f7de1`,
  sky accent `#99c5f5` (sampled portrait background), ink-navy
  `#06142b`, mist `#e3eefc`. Sora headings + Inter body, royal gradient
  CTAs, glass chips/cards, bento radii. **White hero and header** (Kem
  rejected the dark hero): oversized ink headline with royal gradient
  accent, arched sky-background portrait over a sky-to-royal shape,
  white glass system card; About portrait carries a sky offset block.
  Dark ink-navy reserved for the premium $5,000/$10,000 cards,
  diagnostic result, final CTA and footer. Diagnostic questions
  inside their cards; offers as entry banner + start-small duo
  ($300/$500) + 3 flagship cards + premium duo + care strip. Verified
  section by section with screenshots (desktop 1440 + mobile 390) in
  `screenshots/v4/` before pushing; Kem approves screenshots first.
- Contact routes: cnokem@gmail.com, LinkedIn, Behance, Upwork, Fiverr.
- Canonical domain assumed: https://kemonyema.com/ — update the
  `<link rel="canonical">` and Open Graph URL if the live domain differs.
