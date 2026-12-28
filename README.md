# Kem Onyema — Portfolio

Custom apps and websites with AI at the core. A fast, accessible sales page
for businesses and startups: custom AI apps & systems, SaaS products & MVPs,
and custom websites.

## Structure

Static site, no build step. Deploys as-is on Vercel.

- `index.html` — the whole page: hero, testimonial strip, problem,
  interactive diagnostic, offers, process, selected builds
  (Problem → Build → Result), who you'll work with, FAQ, final CTA.
- `styles.css` — all styling. Mobile-first, visible focus states,
  `prefers-reduced-motion` respected.
- `script.js` — progressive enhancement only (footer year + the
  three-question diagnostic). The page works without it.

Total size is well under 200 KB. No embedded base64 media, no horizontal
scrolling, no custom cursor. Images and videos should be added as real
files (WebP/poster + lazy loading) so the page stays fast.

## Placeholders needing Kem's input

1. **Offer prices** — offers currently say "Fixed quote after a scoping
   call." Add starting prices ("from $X") when confirmed; priced offers
   convert better.
2. **Booking link** — CTAs currently open a pre-filled email to
   cnokem@gmail.com. Replace with a Cal.com/Calendly link when ready.
3. **Portrait photo** — the "KO" monogram in the About section is a
   placeholder. Replace with a real portrait (WebP, descriptive alt text).
4. **Testimonial videos** — two videos recovered from the old site
   (Foday Kromah; David) are wired into the trust strip at
   `assets/testimonials/testimonial-1.mp4` / `testimonial-2.mp4` with
   posters and `preload="none"`. The binary files are added to the branch
   separately (the snapshot push is UTF-8 only); until they land, the
   players will not load in preview. Captions tracks and transcripts
   still need adding. No invented names, quotes or ratings.
5. **Project links & results** — selected builds describe capabilities
   only. Add live links and verified results/metrics when available.
6. **Social share image** — add an `og:image` (1200×630) once a portrait
   or share graphic exists.

## Notes

- Positioning: custom software with AI built in. CRM/GoHighLevel/A2P
  appears only as integration proof under Offer 01, not as the headline.
- Contact routes: cnokem@gmail.com, LinkedIn, Behance, Upwork, Fiverr.
- Canonical domain assumed: https://kemonyema.com/ — update the
  `<link rel="canonical">` and Open Graph URL if the live domain differs.
