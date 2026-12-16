<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md: tanweerbaig.co.uk

Read this file, docs/SPEC.md and docs/DESIGN.md before every task. Keep the part below under 40 lines.

## Project map
- content/site.ts : all copy (hero, work cards, bundles, FAQ, contact, CV). Search PLACEHOLDER for gaps.
- lib/page.ts     : builds the home page HTML from content. lib/cv.ts builds /cv.
- app/route.ts, app/cv/route.ts : serve those pages. app/api/quote/route.ts : brief form -> Resend email.
- scene/scene.ts  : Three.js blueprint workshop hero (line drawing, monitor cycles what Tan builds). Bundled by esbuild to public/scene/scene.js (generated, not committed); poster at public/scene/poster.jpg.
- public/css/     : tokens.css (Cyanotype tokens + @font-face) + site.css. public/fonts/: self-hosted woff2. public/site.js: theme, typewriter, reveal, form.
- public/work/    : project screenshots for Selected work.
- docs/SPEC.md    : audience, scope, Done when, Check by. If a request conflicts with it, stop and ask.
- docs/DESIGN.md  : the Cyanotype look. Follow it strictly for any visual change.
- docs/PLAN.md    : the task list, with a prompt for each task. Tick tasks off as they merge.

## Commands
- Install: `npm ci` · Dev: `npm run dev` · Typecheck: `npm run typecheck` · Build: `npm run build`
- Lighthouse: CI runs it on every PR (lighthouserc.json).

## Rules
1. Search before you write. Extend what exists; never make a second version of something.
2. When you replace something, delete the old version and list what you deleted.
3. Plan first for anything bigger than a small fix: files to change, files to delete, how you'll check it.
4. One change per branch and PR. Wait for green CI before merging.
5. Done means typecheck, build and CI pass, and the spec's "Check by" steps were run.
6. Keyforge is a separate site. Link to it; never copy its code here.
7. After 2 failed fixes, stop: give the top 3 likely causes and what evidence to send back.
8. Before handing over, review your own diff for anything duplicated, dead or unused.
9. Update docs/SPEC.md when a rule changes, and this map when the structure changes.
10. Ponytail (github.com/DietrichGebert/ponytail, MIT): write the smallest change that fully works. Reuse what exists, then the platform, then an installed dependency; never add a dependency for a few lines. Never cut validation, error handling, security or accessibility. Risky new logic gets one small test. End each reply with what you skipped and any risk.
