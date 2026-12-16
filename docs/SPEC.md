# Portfolio v3: spec

## Who it's for
Positioning (Tan, 2026-12-15): a full-stack developer for everyone, not a FiveM developer. FiveM is one proof of scale, never the headline.
1. Small businesses and startups who need a web app, API, AWS setup or interactive front end and will send a brief. Primary.
2. Game-server owners (FiveM) who want scripts or in-game UI. Secondary: one bundle, listed last.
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
- Work section: Keyforge case study card (screenshots, 3 results) linking out to its own Vercel site. Hidden until Keyforge has a live URL (Tan, 2026-12-16).
- Fill placeholders: photo, Discord, CV dates.
- Ship on tanweerbaig.co.uk via Vercel.

## Out of scope
Blog, CMS, new demos (Keyforge is the demo), hosting Keyforge inside the portfolio.

## Done when
- Someone who has never heard of FiveM can say what Tan does after 5 seconds on the first screen. The word FiveM is not in the hero or the first-screen proof strip.
- A brief sent from the live site arrives in Tan's inbox.
- Lighthouse: mobile Performance >= 70, desktop >= 85, Accessibility >= 95.
- Phones and reduce-motion get the poster image, not the live city, until tapped.
- No PLACEHOLDER text left; once Keyforge is live, its card links to the live configurator.

## Check by
- Show the preview for 5 seconds to one person who doesn't know FiveM and ask "what does he do?"
- CI on every PR: build, typecheck, Lighthouse CI.
- Tan: open the Vercel preview on a phone and a laptop, send one test brief (2 minutes).
