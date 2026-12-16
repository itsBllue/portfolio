# DESIGN.md - tanweerbaig.co.uk

> Read this file before any visual or UI work on the portfolio and follow it strictly.
> If something isn't covered, propose an addition here before inventing.

## 1. Intent

A personal portfolio for Tan, a London full-stack and FiveM developer who spent years in technical support and provisioning before moving into code. It's read by two people: a **client** (a FiveM server owner or a small business with a brief) checking whether Tan will understand their problem, and a **hiring manager** skimming for proof Tan can ship. Clients come first. In the first 3 seconds it should feel **warm, to the point and a little intriguing**, so the reader thinks "ooh, what's next?" and keeps scrolling.

**Direction: Cyanotype.** Cyanotype is the 1840s sun-printing process that turned paper Prussian blue, and the source of the original blueprints. The page behaves like a sun print: a washed periwinkle ground, ultramarine pigment for anything that matters, and screenshots that are "exposed" in blue until you look closer. The structure comes from a warm IDE at night: big serif headlines, a blinking caret, mono captions and numbered sections.

Is: **warm, direct, curious.** Never: **corporate, flashy.**

## 2. Colour

Grounds are coloured, never white or off-white. That's the whole point of the palette.

### Light ("daylight print")
| Token | Value | Use | Never use for |
|---|---|---|---|
| `--bg` | `#C5CAE4` | page background (washed periwinkle) | |
| `--surface` | `#D2D6EC` | cards, code blocks, nav when scrolled | full-page background |
| `--surface-sunk` | `#B7BDDC` | image wells, input fields, pressed states | text backgrounds |
| `--ink` | `#10132B` | headlines and body text | |
| `--muted` | `#3C4163` | captions, meta, secondary text | long body copy |
| `--accent` | `#2433C4` | the rotating word, caret, links, primary button, focus ring (<10% of screen) | large backgrounds, body text |
| `--on-accent` | `#E4E6F5` | text on accent fills | |
| `--line` | `rgba(16,19,43,0.22)` | hairlines, borders, dividers | |

### Dark ("night print")
| Token | Value |
|---|---|
| `--bg` | `#0E1024` |
| `--surface` | `#161936` |
| `--surface-sunk` | `#0A0C1C` |
| `--ink` | `#E4E6F5` |
| `--muted` | `#A3A8C8` |
| `--accent` | `#8C98FF` |
| `--on-accent` | `#0E1024` |
| `--line` | `rgba(228,230,245,0.16)` |

Contrast checks: ink on bg 12:1+ in both modes; muted on bg ≥ 6:1; accent on bg ≥ 5.5:1 (light) and ≥ 7:1 (dark), so accent is safe for link text.
Dark mode follows `prefers-color-scheme` by default and is overridden by `data-theme="light|dark"` on `<html>` (the nav toggle sets this and remembers it in localStorage).

## 3. Typography

All three are Google Fonts (OFL), loaded with `next/font/google`.

- **Display:** Instrument Serif 400, roman and *italic*. Headlines, project titles, the hero. Tracking -0.01em at 48px and above. The italic carries the warmth, so use it for the second line of the hero and for emphasis inside headlines.
- **Body:** Instrument Sans 400 / 500. 17px, line-height 1.6, max 62ch.
- **Mono:** JetBrains Mono 400. Section numbers, captions, tech stacks, dates, badges. 13px, never for sentences longer than one line.

Scale (px): 13 / 15 / 17 / 22 / 32 / 48 / 72
- Hero: `clamp(44px, 9vw, 72px)`, line-height 1.02
- H2 (section): 48 desktop / 32 mobile, line-height 1.05
- H3 (project title): 32 desktop / 26 mobile
- Body 17, small 15, mono 13

Rules: sentence case everywhere. No all-caps, no letter-spaced eyebrows. Headings use `text-wrap: balance`, body uses `text-wrap: pretty`. Numerals in dates and stats are tabular.

## 4. Space, layout, shape

- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 72, 120. Sections are separated by 120 desktop / 72 mobile.
- **Single reading column, max 720px** on phones and tablets, left-aligned. Bolder pass (2026-12-15): from 1200px the home page may use a two-column grid, with a sticky section title on the left and content on the right, up to 1040px wide. The hero headline may reach 168px.
- Gutters: `max(5vw, 20px)`.
- Radius: **2px** on cards and images (paper has corners), **999px** only on badges and buttons. Nothing in between.
- **No shadows.** Depth comes from 1px `--line` borders and the surface steps.
- Whitespace goes *above* headings, not below. Air is the luxury, so don't fill it.
- Section headings carry a mono number in `--muted`: `01  Selected work`, `02  The path`, `03  What's next`.

## 5. Imagery, icons, texture, motion

- **Cyanotype images (signature):** all project screenshots sit in a `.print` well and render as a two-tone blue print (shadows to accent, highlights to bg). On hover or focus, the real colour fades in over 400ms. On touch devices, colour shows when the card scrolls into the middle of the viewport.
- **Portrait:** one photo of Tan, natural light, shoulders up, also given the cyanotype treatment. No studio-headshot gloss.
- **Icons:** Lucide only, 1.5px stroke, 18px, `currentColor`. Used sparingly (external link, arrow, GitHub, LinkedIn, mail).
- **Texture:** none in the UI. Flat colour fields only.
- **Motion:**
  - Hero typewriter: types the ending at 85ms/char, holds 1.6s, deletes at 45ms/char, pauses 300ms. Endings: `the web.` / `gamers.` / `apps.` / `AI workflows.`
  - Caret: `|` in accent, blinks with 1s `steps(1)`.
  - Section reveal: 12px rise and fade, 400ms, `cubic-bezier(.2,.7,.2,1)`, once only.
  - Theme switch: 350ms background and colour transition.
  - Under `prefers-reduced-motion`: no typing, no reveal. The hero shows "I build things for the web, gamers, apps and AI workflows." as a static line.
  - Bolder pass (2026-12-15): at most three scroll-driven moments on the home page, using transform and opacity only, off under `prefers-reduced-motion`. Currently planned: services rows, scene camera, proof statement fill.
  - Never animate: body text, nav, layout shifts, cursor followers, or anything beyond those three scroll moments.

## 6. Components

**Buttons** (pill, 44px min height, Instrument Sans 500 15px, padding 0 20px)
| Variant | Rest | Hover | Focus-visible | Disabled |
|---|---|---|---|---|
| Primary | `--accent` fill, `--on-accent` text | fill darkens 8% (`color-mix` with ink) | 2px `--accent` outline, 3px offset | 40% opacity on fill, cursor not-allowed |
| Secondary | transparent, 1px `--ink` border | `--surface` fill | same | `--line` border, `--muted` text |
| Link | `--ink` text, 1.5px `--accent` underline, 4px offset | underline thickens to 3px | same | n/a |

One primary per screen. "What's next ↓" in the hero is a **link**, not a button.

**Inputs:** `--surface-sunk` fill, 1px `--line` border, 2px radius, 44px tall, 16px text. Focus: border becomes `--accent` plus the focus outline. Error: 1px `#B3261E` (light) / `#FF8A80` (dark) border, message below in 13px.

**Nav:** sticky, transparent until scrolled 24px, then `--surface` with a bottom hairline. Left: wordmark *tan.* in Instrument Serif italic 24px. Right: mono 13px links (`work`, `path`, `contact`) plus the theme toggle (`◐` icon button, aria-label "Switch to dark mode").

**Project card ("exposure"):**
- Top: `.print` image well, 16:10, 2px radius.
- Caption strip in mono 13px muted: `01 — React · TypeScript — 2026`.
- Title in Instrument Serif 32.
- One or two sentences on the problem and what changed. No adjective lists.
- Status badge: outlined pill, mono 12px, `Live` / `In progress` / `Private`.
- Whole card is one link with a focus ring around the full card.

**Badges:** 1px `--line` border, transparent fill, mono 12px, 999px radius. `Open to work` is the only badge allowed an accent fill.

**Tables** (if used, e.g. experience): no vertical borders, hairline rows, mono dates in a left column.

## 7. Voice and copy

Tone rules:
1. **Talk like Tan across a desk.** First person, short sentences, contractions.
2. **Specific beats impressive.** Say what was built, for whom, and what changed. No claims you can't link to.
3. **Leave a thread to pull.** End sections with a small "what's next" so the reader keeps going.

Use: *I build, shipped, here's how, currently, what's next, the problem was.*
Ban: *unlock, seamless, elevate, passionate, cutting-edge, leverage, rockstar/ninja, "in today's fast-paced world", "solutions".*

Example hero:
> **Hi, I'm Tan.**
> *I build things for* **the web.|**
> Six years inside a utility company's support desk showed me where people get stuck. Now I build the screens they use.
> What's next ↓

(The subline is a draft. Rewrite it in Tan's own words before shipping.)

## 8. Don'ts (anti-slop blocklist)

- No white, off-white or cream backgrounds, in any mode.
- No Inter, Roboto, Arial or system font as display or body.
- No purple-to-blue gradients, no gradients at all, no glassmorphism, no glow.
- No centred hero with three identical feature cards and a generic CTA.
- No emoji as icons; Lucide only.
- No skill bars, percentage meters or logo walls of every tool ever touched.
- No fake stats, testimonials or client logos. Only things that are real and linkable.
- No shadows. No radius other than 2px or 999px.
- No second accent colour. Status colours appear only in form errors.
- No amber or neon (the round-one palettes Tan rejected).

## 9. References

- **santifer.io**: borrow the single scrolling column, the first-person hello, and project cards with a status badge and a stack line. Don't copy its dark-only theme, layout or copy.
- **Cyanotype prints / original blueprints**: borrow the periwinkle-to-Prussian blue range and the two-tone image treatment.
- **Warm IDE themes**: borrow the caret, the mono captions and the numbered sections.

## 10. Implementation notes (this repo)

- Pages are plain HTML strings built in `lib/page.ts` and `lib/cv.ts`, served by route handlers. No React components, no Tailwind.
- Tokens: `public/css/tokens.css` (from this file). Page styles: `public/css/site.css`. Change values here first, then there.
- Fonts load from Google Fonts in `head()` in `lib/page.ts`.
- Theme flash is avoided by an inline script in `head()` that sets `data-theme` from localStorage before paint.
- The 3D workshop (`scene/scene.ts`) is the one heavy effect on the site. It is a blueprint in both themes: ultramarine ground, periwinkle lines, no lights, shadows, bloom or glow.
