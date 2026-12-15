# Portfolio v3: spec

## Who it's for
1. FiveM server owners who want scripts or in-game UI (NUI). They arrive from Discord links, often on a phone.
2. Small businesses and startups who want a web app, API or AWS setup and will send a brief.
Recruiters get a quiet /cv page only.

## What a visitor should do
Send a brief (bundle, budget range, timeline, email or Discord). Tan replies with a fixed quote within 48 hours.

## Starting point (already built, Nov 2026)
Next.js 16 site (this repo, v3): Three.js "living server city" hero, 4 bundles,
proof line ("major servers with 200+ concurrent players"), FAQ, process, brief form (Resend), /cv.
Not deployed yet. Live tanweerbaig.co.uk is still the 2021 site.

## Look
Cyanotype system (Dec 2026): washed periwinkle / ultramarine, deep navy in dark mode, follows system theme,
Instrument Serif + Instrument Sans + JetBrains Mono, rotating hero line (web, gamers, apps, AI workflows).
The city stays as the one 3D moment, recoloured to match. Bolder pass: big hero type and at most three scroll moments (see DESIGN.md). No other heavy effects.

## In scope
- Work section: Keyforge case study card (screenshots, 3 results) linking out to its own Vercel site.
- Fill placeholders: photo, Discord, CV dates.
- Ship on tanweerbaig.co.uk via Vercel.

## Out of scope
Blog, CMS, new demos (Keyforge is the demo), hosting Keyforge inside the portfolio.

## Done when
- A brief sent from the live site arrives in Tan's inbox.
- Lighthouse: mobile Performance >= 70, desktop >= 85, Accessibility >= 95.
- Phones and reduce-motion get the poster image, not the live city, until tapped.
- No PLACEHOLDER text left; Keyforge link opens the live configurator.

## Check by
- CI on every PR: build, typecheck, Lighthouse CI.
- Tan: open the Vercel preview on a phone and a laptop, send one test brief (2 minutes).
