# Relaunch plan: tanweerbaig.co.uk

How to use this file (for Tan): open a **new** Claude Code chat on this repo for each task, pick
**Sonnet**, and paste the task's "Prompt" block. One task = one branch = one PR. Merge only when CI
is green and you've done the "Check by" step. Tick the box here in the same PR.

Every task reads: `AGENTS.md` (map + rules), `docs/SPEC.md` (who it's for, Done when),
`docs/DESIGN.md` (the Cyanotype look). If a task needs something those files don't cover, the agent
must ask, not invent.

## Status
- [x] 1. v3 build on master, AGENTS.md, SPEC.md, CI (PR #15)
- [ ] 2. Cyanotype restyle + recoloured city (PR #16, draft: finish with task 2b)
- [ ] 2c. Bolder layout and motion
- [ ] 3. Selected work: Keyforge case study
- [ ] 4. Real content: photo, Discord, CV dates, hero subline
- [ ] 5. Brief form sends email (Resend)
- [ ] 6. Performance pass to the spec's Lighthouse targets
- [ ] 7. Launch on tanweerbaig.co.uk

---

## 2b. Finish the Cyanotype restyle (PR #16)
Already done in #16: kit removed, `public/css/tokens.css` + `site.css`, `public/site.js`, new `lib/page.ts`
and `lib/cv.ts`, city recoloured with no bloom, new poster, DESIGN.md in docs.

**Prompt**
> Read AGENTS.md, docs/SPEC.md and docs/DESIGN.md. Check out the branch of PR #16.
> Review the page against DESIGN.md sections 2 to 8 at 1440px and 390px, light and dark, and list
> every rule it breaks. Fix only those. Don't add sections or effects. Then run typecheck and build,
> push, and wait for CI.

**Done when:** no DESIGN.md rule is broken. Phone and reduced motion show the poster and the
"Start the live city" button. Desktop starts the city by itself. CI is green, with Lighthouse accessibility at 95 or above.
**Check by:** open the Vercel preview on your phone and laptop, then switch the ◐ theme. (2 minutes)

## 2c. Bolder layout and motion (Tan's call, 2026-12-15: "bolder layout and motion")
Do this after 2b is merged. It needs no new content. It is allowed to bend two DESIGN.md rules (single
720px column, no parallax); DESIGN.md section 4/5 and SPEC.md "Look" were updated to say how far.

**Prompt**
> Read AGENTS.md, docs/SPEC.md and docs/DESIGN.md (sections 4 and 5, "Bolder pass"). Make the page
> bolder without leaving the Cyanotype palette, fonts or tokens. Plan first and wait for my OK. Then:
> 1) Hero: headline at clamp(56px, 12vw, 168px), the city full-bleed under it and the first screen
> filling 100svh. 2) Wide layout at 1200px and up: section titles in a sticky left column, content on
> the right (keep one column on phones). 3) Three scroll moments, no more: (a) services list rows
> reveal one by one with oversized mono numerals, (b) the city's camera eases as you scroll past the
> hero, (c) the "200+ concurrent players" statement fills in word by word. 4) A hover or focus state on every link and card with
> some personality (underline draws in, the print exposes). Use transform and opacity only, put the scroll work in public/site.js,
> and honour prefers-reduced-motion (static, nothing hidden). Don't add libraries.

**Done when:** at 1440px the first screen is a statement, not a page of text. Exactly three scroll
moments exist. Reduced motion shows everything with no movement. Mobile Performance is still 70 or above in CI.
**Check by:** scroll the preview on a laptop and a phone, then turn on "reduce motion" in your OS and reload.

## 3. Selected work: Keyforge case study
**Prompt**
> Read AGENTS.md, docs/SPEC.md and docs/DESIGN.md (section 6, Project card). Add a "Selected work"
> section as section 01, right after the hero (renumber the others). It holds one project card for
> Keyforge, built from a new `work` array in content/site.ts so more projects can be added later.
> Card: `.print` image well using public/work/keyforge.jpg, caption "01 — React · three.js · TypeScript — 2026",
> title "Keyforge, a 3D product configurator", two sentences from the brief below, a "Live" badge, and
> the whole card links out to KEYFORGE_URL in a new tab. Don't copy any Keyforge code.
> Brief: a 3D keyboard configurator built from data (3 layouts, 232 keys, no model files), live
> per-key pricing with 22 tests, typing sounds synthesised in the browser, colourway from a photo.
> Results: Lighthouse accessibility 100, desktop performance 95, 93 unit and 13 browser tests in CI.

Before running it, replace KEYFORGE_URL with Keyforge's production URL (Vercel project
itsbllues-projects/keyforge). If it isn't public yet, use the URL anyway and mark the badge "In progress".

**Done when:** the card shows the image as a blue print that turns to full colour on hover (and in
the middle of the screen on a phone). The link opens Keyforge. CI is green.
**Check by:** hover the card on a laptop, scroll past it on a phone, then click it.

## 4. Real content
Tan supplies: a square photo (at least 800×800), Discord username and profile link, Utility Warehouse
titles and dates, and the hero subline in their own words (or OK the current one).
**Prompt**
> Read AGENTS.md. Put the photo at public/tan.jpg and update content/site.ts: about.photo, contact.discordHandle,
> contact.discordUrl, cv.experience dates/titles, hero.intro. Values: [paste them]. Remove every
> PLACEHOLDER comment you resolve. Don't change any layout or CSS.

**Done when:** `grep -rn PLACEHOLDER content lib` prints nothing, and the Discord link shows in the brief section.
**Check by:** read the hero and About on the preview out loud once.

## 5. Brief form sends email
Tan does this part (5 minutes): create a free Resend account, verify tanweerbaig.co.uk, then add
`RESEND_API_KEY`, `QUOTE_TO_EMAIL` and `QUOTE_FROM_EMAIL` (for example quotes@tanweerbaig.co.uk) in Vercel → portfolio →
Settings → Environment Variables, for Preview and Production. No code change is needed. app/api/quote/route.ts already reads them.
**Done when:** a brief sent from the preview arrives in Tan's inbox, and the form shows the success line.
**Check by:** send one test brief from your phone.

## 6. Performance pass
**Prompt**
> Read AGENTS.md and docs/SPEC.md (Done when). Get Lighthouse to Performance 70 or above on mobile and 85
> or above on desktop without removing the city or changing the look. Measure first with
> `npx lighthouse` (mobile and --preset=desktop) and list the top 3 costs before changing anything.
> Likely candidates: Google Fonts blocking render (self-host or preload the 4 files), the city
> starting during load on desktop (start it on first scroll, pointer move or after 3 s idle), and
> the 585 KB city.js (import only the three.js parts it uses). Then make performance an error, not
> a warning, in lighthouserc.json and add a desktop run.

**Done when:** CI enforces both targets and passes.
**Check by:** the CI Lighthouse report links in the PR.

## 7. Launch
Tan does this: in Vercel → portfolio → Settings → Domains, make sure tanweerbaig.co.uk and www point at
this project's production (master). Then run the spec's "Done when" list on the live site.
**Done when:** every line of SPEC.md "Done when" is true on the live domain.

---

## Rules that save tokens
- Paste only the task's prompt. The repo files carry the context, so don't re-explain the project.
- One task per chat. Close the chat after the PR merges.
- If CI fails twice on the same thing, stop and start a fresh chat with the error and what was tried (AGENTS.md rule 7).
- Use a stronger model only for task 6, if Sonnet's first attempt doesn't move the score.
