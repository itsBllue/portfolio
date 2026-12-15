/**
 * The home page, rendered as plain HTML from content/site.ts.
 *
 * Built on the taste-skill kit (public/assets): system.css / system.js run the layout, nav, form,
 * card loops, the hero's shader ground and the two scroll moments. The page is served by
 * app/route.ts as a static document, so the kit's scripts own the DOM (no React hydration).
 *
 * Deal (taste-skill 2.5.1): type software · hero split · nav-centre · close-type · footer-columns ·
 * rhythm surface-pairs · buttons solid · mark stack · palette green-black-bone · type Bricolage
 * Grotesque + Figtree + DM Mono · ground sand · effect: the Three.js city in the hero (city/city.ts) · card ground
 * silk-folds · moments word-highlight (#proof) and line-carries-colour (#about).
 */
import { bundles, site } from "@/content/site";

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const arrow = `<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>`;
const tick = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg>`;
const termTick = `<svg class="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg>`;

export const MAIN_ACTION = "Send a brief";

/** Everything in <head> shared by every page of the site. */
export function head({ title, description, path = "/" }: { title: string; description: string; path?: string }) {
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${site.url}/share.jpg">
<meta property="og:url" content="${site.url}${path}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#161c1a">
<link rel="canonical" href="${site.url}${path}">
<meta name="site-kind" content="software">
<meta name="page-type" content="software">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..700&family=Figtree:wght@400..600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/system.css">
<link rel="stylesheet" href="/assets/ui/cards.css">
<link rel="stylesheet" href="/assets/motion/motion.css">
<link rel="stylesheet" href="/assets/backgrounds/backgrounds.css">
<link rel="stylesheet" href="/assets/layout/layout.css">
<link rel="stylesheet" href="/assets/icons/icon.css">
<style>
:root {
  --p-bg: #161c1a; --p-surface: #1f2725; --p-ink: #e3e2da; --p-muted: #8e948d;
  --p-accent: #9fc7b8; --p-accent-ink: #161c1a; --p-action: #9fc7b8; --p-action-ink: #161c1a;
  --p-inv-bg: #e3e2da; --p-inv-surface: #d3d2cb; --p-inv-ink: #161c1a; --p-inv-muted: #555a55;
  --p-inv-accent: #161c1a; --p-inv-accent-ink: #e3e2da; --p-inv-action: #161c1a; --p-inv-action-ink: #e3e2da;
  --font-display: "Bricolage Grotesque", system-ui, sans-serif;
  --font-text: "Figtree", system-ui, sans-serif;
  --font-mono: "DM Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 400;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.04em;
  --display-stretch: 96%;
}
</style>
<link rel="stylesheet" href="/assets/ui/base.css">
<link rel="stylesheet" href="/assets/ui/window/fragment.css">
<link rel="stylesheet" href="/assets/ui/pipeline-board/fragment.css">
<link rel="stylesheet" href="/assets/ui/terminal-run/fragment.css">
<link rel="stylesheet" href="/assets/ui/checklist/fragment.css">
<link rel="stylesheet" href="/assets/ui/notify/fragment.css">
<link rel="stylesheet" href="/assets/diagrams/diagram.css">
<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
<script src="/assets/backgrounds/backgrounds.js"></script>
<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>
<link rel="modulepreload" href="/assets/moments/moments.js">
<link rel="modulepreload" href="/assets/moments/lib.js">
<link rel="modulepreload" href="/assets/moments/word-highlight/moment.js">
<link rel="modulepreload" href="/assets/moments/line-carries-colour/moment.js">`;
}

const navWords = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#stack", label: "Stack" },
  { href: "#about", label: "About" },
  { href: "#questions", label: "Questions" },
];

export function nav(base = "") {
  const words = navWords
    .map((w) =>
      w.label === "Services"
        ? `<div class="nav__item">
        <a class="nav__link" href="${base}${w.href}">${w.label} <svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <div class="nav__menu"><div class="wrap grid">
          <div class="menu-col span-3">
            <p class="t-label">Game servers</p>
            <a href="${base}#services">FiveM development<span>Scripts and in-game interfaces</span></a>
          </div>
          <div class="menu-col span-3">
            <p class="t-label">Web</p>
            <a href="${base}#services">Full-stack web apps<span>Portals, dashboards, booking systems</span></a>
            <a href="${base}#services">Backend and cloud<span>APIs, databases and AWS</span></a>
            <a href="${base}#services">Frontend builds<span>From Figma to fast pages</span></a>
          </div>
          <div class="menu-col span-3">
            <p class="t-label">Working together</p>
            <a href="${base}#process">How a project runs<span>Brief, quote, builds, handover</span></a>
            <a href="/cv">Experience and CV<span>For recruiters and hiring managers</span></a>
          </div>
        </div></div>
      </div>`
        : `<div class="nav__item"><a class="nav__link" href="${base}${w.href}">${w.label}</a></div>`,
    )
    .join("\n      ");
  return `<header class="nav nav--centre">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">Skip to content</a>
    <a class="nav__logo" href="${base || "#top"}"><span class="mark" data-mark="stack" aria-hidden="true"></span>${esc(site.name)}</a>
    <nav class="nav__links" aria-label="Main">
      ${words}
    </nav>
    <div class="nav__actions">
      <a class="btn btn--primary" href="${base}#brief">${MAIN_ACTION}</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>
</header>`;
}

/* ---------- hero ---------- */

function hero() {
  const h = site.hero;
  return `<section class="hero hero--split" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>${esc(h.kicker)}</p>
        <h1 id="hero-h">${esc(h.headline)}</h1>
        <p class="hero__lead">${esc(h.intro)}</p>
        <div class="btn-row"><a class="btn btn--primary" href="#brief">${MAIN_ACTION}${arrow}</a><a class="btn btn--secondary" href="#services">See the services</a></div>
      </div>
      <div class="hero__media city span-6 start-7" data-city data-visual role="group" aria-label="A live 3D city in Three.js: ${esc(h.city.label)}">
        <img class="city__poster" src="/city/poster.jpg" alt="A low-poly city at dusk, its streets full of glowing player markers" width="1256" height="1432" fetchpriority="high">
        <div class="city__hud">
          <p class="city__title"><span class="ly-live">Server live</span></p>
          <dl class="city__stats">
            <div><dt>Players</dt><dd data-city-players>214</dd></div>
            <div><dt>Avg query</dt><dd data-city-query>2.8 ms</dd></div>
            <div><dt>Events/s</dt><dd data-city-eps>38</dd></div>
          </dl>
          <button class="city__toggle" type="button" aria-pressed="false" data-city-peak><span class="city__switch" aria-hidden="true"></span>Peak hour</button>
          <p class="city__help">Drag to turn the city. Click a player to follow them.</p>
        </div>
        <ol class="city__feed" aria-hidden="true" data-city-feed></ol>
        <p class="city__tag" role="status" hidden data-city-tag></p>
        <button class="city__start btn btn--secondary" type="button" hidden data-city-start>Start the live city</button>
        <button class="city__pause" type="button" aria-label="Pause the city" data-city-pause data-state="playing"><svg viewBox="0 0 16 16" aria-hidden="true"><path class="i-pause" d="M5 3.5v9M11 3.5v9"/><path class="i-play" d="M5 3.2v9.6L12.5 8z"/></svg></button>
      </div>
    </div></div>
  </section>`;
}

/* ---------- work: the app frame ---------- */

const releases: [string, string, string, string, number, string][] = [
  // [initials, project, change, status, tone, age]
  ["BP", "booking-portal", "Reminder emails · +118 −12", "Testing", 2, "now"],
  ["GN", "garage-nui", "Plate search · +42 −8", "Queued", 1, "4m"],
  ["IV", "inventory", "Stack splitting · +17 −9", "Queued", 3, "9m"],
  ["MD", "mdt-tablet", "Warrant list paging · +64 −21", "Queued", 4, "16m"],
  ["CP", "client-portal", "Invoice PDFs · +203 −40", "Live", 5, "1h"],
  ["HS", "housing", "Key sharing · +88 −14", "Live", 2, "3h"],
  ["JB", "jobs-core", "Payout query index · +6 −2", "Live", 3, "5h"],
  ["AD", "admin-dashboard", "Live player count · +51 −7", "Live", 1, "1d"],
  ["BA", "bookings-api", "GraphQL pagination · +97 −33", "Live", 4, "2d"],
  ["PH", "phone-nui", "Dark mode · +140 −26", "Live", 5, "3d"],
];

function work() {
  const rows = releases
    .map(
      ([i, who, sub, st, tone, age]) =>
        `<li class="ui-win__row" data-row><span class="ui-avatar" data-tone="${tone}">${i}</span><span class="ui-win__who">${who}</span><span class="ui-win__sub">${sub}</span><span class="ui-win__st${st === "Live" ? " is-done" : ""}" data-st>${st}</span><span class="ui-win__age">${age}</span></li>`,
    )
    .join("\n              ");
  const tool = (id: string) => `<span class="ui-pipe__tool" aria-hidden="true"><img src="/assets/icons/${id}.svg" data-icon="${id}" alt="" width="16" height="16" loading="lazy"></span>`;
  return `<section class="section" id="work" aria-labelledby="work-h">
    <div class="wrap">
      <div class="grid">
        <h2 class="span-5" id="work-h">FiveM and web releases, tested first</h2>
        <p class="span-6 start-7">Every change runs through checks and tests first. You see each release, its status and what changed, and nothing reaches your players or customers until it passes. <a class="link" href="#process">See how a project runs</a></p>
      </div>
      <div class="ui app fill" role="img" aria-label="A release list beside an open build: booking-portal is tested, built and deployed to AWS" data-ui-pause-host>
        <div class="app__pane app__pane--list">
          <div class="ui ui-panel ui-win" data-ui="window" data-open="Queued" data-work="Testing" data-done="Live">
            <div class="ui-win__bar">
              <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="ui-win__crumb"><svg class="ui-brand" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="4.5" cy="3.5" r="1.5"/><circle cx="4.5" cy="12.5" r="1.5"/><circle cx="11.5" cy="5" r="1.5"/><path d="M4.5 5v6M11.5 6.5c0 2.6-2.2 3.6-5.6 4.6"/></svg>Releases <i>/</i> <b>All</b></span>
              <span class="ui-spacer"></span>
              <span class="ui-win__search" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-win__ph">Search</span><span class="ui-kbd">/</span></span>
            </div>
            <div class="ui-win__body">
              <nav class="ui-win__side" aria-hidden="true">
                <span class="ui-win__nav is-on"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 9h3l1 1.5h3l1-1.5h3"/><path d="M2.5 9 4 3.5h8L13.5 9v3.5h-11z"/></svg>All<em>10</em></span>
                <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5"/><path d="M8 5v3l2 1.5"/></svg>Queued<em>3</em></span>
                <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg>Live<em>6</em></span>
                <span class="ui-win__label">Views</span>
                <span class="ui-win__nav"><span class="ui-win__hash">#</span>FiveM</span>
                <span class="ui-win__nav"><span class="ui-win__hash">#</span>Web</span>
              </nav>
              <div class="ui-win__main">
                <div class="ui-win__cols" aria-hidden="true"><span>Project</span><span>Change</span><span>Status</span><span>Age</span></div>
                <ul class="ui-win__rows">
              ${rows}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div class="app__pane app__pane--open" data-ui-loop>
          <div class="ui ui-panel ui-pipe" data-ui="pipeline-board">
            <div class="ui-pipe__head">
              <svg class="ui-icon ui-pipe__branch" viewBox="0 0 16 16" aria-hidden="true"><circle cx="4.5" cy="3.5" r="1.5"/><circle cx="4.5" cy="12.5" r="1.5"/><circle cx="11.5" cy="5" r="1.5"/><path d="M4.5 5v6M11.5 6.5c0 2.6-2.2 3.6-5.6 4.6"/></svg>
              <span class="ui-pipe__repo">booking-portal</span><i class="ui-pipe__slash">/</i><code class="ui-pipe__ref">main</code>
              <span class="ui-pipe__run">#214</span>
              <span class="ui-spacer"></span>
              <span class="ui-pipe__total"><svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8.5" r="5.5"/><path d="M8 5.5v3l2 1.25M6.5 1.75h3"/></svg><span data-pipe-total>1m 04s</span></span>
              <span class="ui-chip ui-chip--ink ui-chip--live ui-pipe__chip" data-pipe-chip data-done="Passed">Running</span>
            </div>
            <div class="ui-pipe__commit">
              <span class="ui-avatar" data-tone="2">TB</span>
              <span class="ui-pipe__msg">Send booking reminders a day before</span>
              <code class="ui-pipe__sha">8c41d0a</code>
              <button class="ui-btn ui-btn--ghost ui-btn--sm ui-pipe__btn" type="button" tabindex="-1" data-pipe-btn data-done="Re-run">Cancel</button>
            </div>
            <ol class="ui-pipe__steps">
              <li class="ui-pipe__step is-done" data-step="checkout"><span class="ui-pipe__ico">${tick}</span><span class="ui-pipe__name">${tool("git")}<span class="ui-pipe__nm">Fetch</span></span><code class="ui-pipe__cmd">git fetch --depth 1</code><span class="ui-pipe__time" data-time>3s</span><span class="ui-pipe__bar"><i></i></span></li>
              <li class="ui-pipe__step is-done" data-step="install"><span class="ui-pipe__ico">${tick}</span><span class="ui-pipe__name">${tool("npm")}<span class="ui-pipe__nm">Install</span></span><code class="ui-pipe__cmd">npm ci</code><span class="ui-pipe__time" data-time>29s</span><span class="ui-pipe__bar"><i></i></span></li>
              <li class="ui-pipe__step is-run" data-step="test" style="--k:0.6"><span class="ui-pipe__ico">${tick}</span><span class="ui-pipe__name">${tool("vitest")}<span class="ui-pipe__nm">Test</span></span><code class="ui-pipe__cmd">npm test</code><span class="ui-pipe__time" data-time="52s">32s</span><span class="ui-pipe__bar"><i></i></span></li>
              <li class="ui-pipe__step" data-step="build"><span class="ui-pipe__ico">${tick}</span><span class="ui-pipe__name">${tool("docker")}<span class="ui-pipe__nm">Build</span></span><code class="ui-pipe__cmd">docker build .</code><span class="ui-pipe__time" data-time="48s">Queued</span><span class="ui-pipe__bar"><i></i></span></li>
              <li class="ui-pipe__step" data-step="deploy"><span class="ui-pipe__ico">${tick}</span><span class="ui-pipe__name">${tool("aws")}<span class="ui-pipe__nm">Deploy</span></span><code class="ui-pipe__cmd">cdk deploy</code><span class="ui-pipe__time" data-time="1m 10s">Queued</span><span class="ui-pipe__bar"><i></i></span></li>
            </ol>
            <div class="ui-pipe__log" aria-hidden="true">
              <span class="ui-pipe__line" data-step="checkout"><b>$</b>git fetch --depth 1 origin main</span>
              <span class="ui-pipe__line" data-step="checkout">HEAD is now at 8c41d0a Send booking reminders</span>
              <span class="ui-pipe__line" data-step="install"><b>$</b>npm ci</span>
              <span class="ui-pipe__line" data-step="install">added 641 packages in 5s</span>
              <span class="ui-pipe__line" data-step="install">found 0 vulnerabilities</span>
              <span class="ui-pipe__line is-on" data-step="test"><b>$</b>npm test</span>
              <span class="ui-pipe__line is-on" data-step="test">reminders/schedule.test: 22 passed</span>
              <span class="ui-pipe__line is-on" data-step="test">bookings/api.test: 37 passed</span>
              <span class="ui-pipe__line is-on" data-step="test">auth/session.test: 14 passed</span>
              <span class="ui-pipe__line" data-step="build"><b>$</b>docker build -t portal:8c41d0a .</span>
              <span class="ui-pipe__line" data-step="build">#6 [3/5] RUN npm run build</span>
              <span class="ui-pipe__line" data-step="deploy"><b>$</b>cdk deploy PortalStack</span>
              <span class="ui-pipe__line" data-step="deploy">PortalStack: deployed to eu-west-2</span>
              <span class="ui-pipe__line" data-step="deploy">health check passed on 2 of 2</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

/* ---------- services: features 2x2 ---------- */

function services() {
  const [fivem, full, back, front] = bundles;
  const card = (b: (typeof bundles)[number], panel: string, seed: number, extra = "") =>
    `<article class="card card--row span-6 m-nolift">
            <h3>${esc(b.title)}</h3>
            <p>${esc(b.line)}</p>
            <div class="panel panel--flush" data-fx="silk-folds" data-fx-seed="${seed}" data-fx-params='{"drift":0,"speed":0}' data-fx-palette='${extra || `{"bg":"#d9ccb7","surface":"#e9e0d2","ink":"#2a2622","accent":"#a8794a"}`}'>
              ${panel}
            </div>
          </article>`;

  const term = `<div class="stage"><div class="at-rise fit" style="--fit-max:440px;--ax:max(24px, 50% - 220px);--ay:40px;--ay-sm:24px" data-ui-loop>
                <div class="ui ui-panel ui-term" data-ui="terminal-run">
                  <div class="ui-term__head">
                    <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                    <span class="ui-term__title">garage/nui</span>
                    <span class="ui-meta">zsh</span>
                    <span class="ui-spacer"></span>
                    <span class="ui-chip ui-chip--plain ui-term__branch">main</span>
                  </div>
                  <div class="ui-term__screen" data-term-screen>
                    <div class="ui-term__track" data-term-track>
                      <div class="ui-term__ln ui-term__cmd"><span class="ui-term__cwd">~/<span class="ui-term__up">garage/</span>nui</span><span class="ui-term__sig">$</span><span class="ui-term__typed" data-term-cmd>npm test</span></div>
                      <div class="ui-term__ln ui-term__meter" data-term-out data-term-meter><span class="ui-term__bar" style="--p:1"><i></i></span><span class="ui-term__count" data-term-count>4 of 4 files</span></div>
                      <div class="ui-term__ln ui-term__log" data-term-out data-term-step>${termTick}<span class="ui-term__path">PlateSearch.test.tsx</span><span class="ui-term__n">12 tests</span><span class="ui-term__t">318ms</span></div>
                      <div class="ui-term__ln ui-term__log" data-term-out data-term-step>${termTick}<span class="ui-term__path">useNuiEvent.test.ts</span><span class="ui-term__n">8 tests</span><span class="ui-term__t">141ms</span></div>
                      <div class="ui-term__ln ui-term__log" data-term-out data-term-step>${termTick}<span class="ui-term__path">vehicles.query.test.ts</span><span class="ui-term__n">15 tests</span><span class="ui-term__t">602ms</span></div>
                      <div class="ui-term__ln ui-term__log" data-term-out data-term-step>${termTick}<span class="ui-term__path">store.test.ts</span><span class="ui-term__n">9 tests</span><span class="ui-term__t">97ms</span></div>
                      <div class="ui-term__ln ui-term__gap" data-term-out aria-hidden="true"></div>
                      <div class="ui-term__ln ui-term__sum" data-term-out><span class="ui-term__key">Tests</span><span class="ui-term__val">44 passed</span><span class="ui-term__dim">(44)</span></div>
                      <div class="ui-term__ln ui-term__done" data-term-out data-term-done><span class="ui-term__ok"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.3 2.4 2.4 4.6-5"/></svg></span><b>Done</b><span class="ui-term__dim">in 1.16s</span></div>
                      <div class="ui-term__ln ui-term__cmd" data-term-next><span class="ui-term__cwd">~/<span class="ui-term__up">garage/</span>nui</span><span class="ui-term__sig">$</span><span class="ui-term__typed"></span><i class="ui-term__caret" aria-hidden="true"></i></div>
                    </div>
                  </div>
                </div>
              </div></div>`;

  const checks = `<div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max:340px;--ax:max(24px, 50% - 170px);--ay:40px;--ay-sm:24px">
                <div class="ui ui-panel ui-checks" data-ui="checklist">
                  <div class="ui-checks__head"><div class="ui-title">Client portal launch</div><span class="ui-spacer"></span><div class="ui-meta" data-checks-count>3 of 5</div></div>
                  <div class="ui-checks__bar"><i data-checks-bar style="--k:0.6"></i></div>
                  <ul class="ui-checks__list">
                    <li class="ui-check is-done"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Sign-in and accounts</span></li>
                    <li class="ui-check is-done"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Bookings API in GraphQL</span></li>
                    <li class="ui-check is-done"><span class="ui-check__box">${tick}</span><span class="ui-check__label">PostgreSQL schema migrated</span></li>
                    <li class="ui-check"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Deploy to AWS in London</span></li>
                    <li class="ui-check"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Hand over code and docs</span></li>
                  </ul>
                </div>
              </div></div>`;

  const hub = `<div class="dg" data-diagram><script type="application/json">${JSON.stringify({
    layout: "hub",
    alt: "One API reads and writes PostgreSQL, MySQL and MongoDB, serves GraphQL and runs on Node.js and AWS.",
    center: { label: "Your API", icon: "ui:server" },
    spokes: [
      { label: "PostgreSQL", icon: "postgres" },
      { label: "MySQL", icon: "mysql" },
      { label: "MongoDB", icon: "mongodb" },
      { label: "GraphQL", icon: "graphql" },
      { label: "Node.js", icon: "nodejs" },
      { label: "AWS", icon: "aws" },
    ],
  })}</script></div>`;

  const notes = `<div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max:380px;--ax:32px;--ay:calc(100% - 180px);--ay-sm:calc(100% - 180px)">
                <div class="ui ui-notify" data-ui="notify">
                  <ul class="ui-notify__list" data-notify-list>
                    <li class="ui-note"><span class="ui-note__ico"><img src="/assets/icons/figma.svg" data-icon="figma" alt="" width="14" height="20" loading="lazy"></span><span class="ui-note__text"><span class="ui-note__title">Checkout built from Figma<time>now</time></span><span class="ui-note__body">6 screens, phone and desktop</span></span><span class="ui-btn ui-btn--sm ui-note__btn">Open</span></li>
                    <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg></span><span class="ui-note__text"><span class="ui-note__title">Accessibility pass<time>6m</time></span><span class="ui-note__body">Keyboard and screen reader checked</span></span></li>
                    <li class="ui-note"><span class="ui-note__ico"><img src="/assets/icons/typescript.svg" data-icon="typescript" alt="" width="18" height="18" loading="lazy"></span><span class="ui-note__text"><span class="ui-note__title">Components typed<time>1h</time></span><span class="ui-note__body">24 components in TypeScript</span></span></li>
                  </ul>
                </div>
              </div></div>`;

  return `<section class="section g2" id="services" aria-labelledby="services-h">
    <div class="wrap">
      <div class="group">
        <div class="section-head">
          <h2 id="services-h">What I build. <span class="muted">One script or a whole product.</span></h2>
        </div>
        <div class="grid">
          ${card(fivem, term, 21)}
          ${card(full, checks, 22, `{"bg":"#c6d3df","surface":"#d6e0e9","ink":"#25303a","accent":"#7f9fbd","tone":1}`)}
        </div>
      </div>
      <div class="grid">
          ${card(back, hub, 23, `{"bg":"#cdd6c6","surface":"#dce3d6","ink":"#262d24","accent":"#6c8e63"}`)}
          ${card(front, notes, 24)}
      </div>
    </div>
  </section>`;
}

/* ---------- proof: the word-highlight statement ---------- */

function proof() {
  const facts = site.proof.facts
    .map((f) => `<li><span class="rows__name">${esc(f.label)}</span><span class="rows__value">${esc(f.detail)}</span></li>`)
    .join("");
  return `<section class="section statement" id="proof" data-moment="word-highlight" aria-labelledby="proof-h">
    <div class="wrap">
      <h2 class="t-label" id="proof-h">FiveM track record</h2>
      <p class="mo-wh__text">Systems I've built have run on major FiveM servers with <strong>200+ concurrent players</strong>, where a slow query is something people notice within seconds.</p>
      <ul class="rows proof__facts">${facts}</ul>
    </div>
  </section>`;
}

/* ---------- stack: real tool icons ---------- */


const RING = {"layout": "ring", "motion": {"pulse": "none"}, "alt": "The tools Tan builds with: FiveM, React, SolidJS, TypeScript, Three.js, PostgreSQL, AWS and Figma, around one project.", "center": {"label": "Your project", "icon": "ui:layers"}, "ring": [{"label": "FiveM", "icon": "si:fivem"}, {"label": "React", "icon": "react"}, {"label": "SolidJS", "icon": "solidjs"}, {"label": "TypeScript", "icon": "typescript"}, {"label": "Three.js", "icon": "threejs"}, {"label": "PostgreSQL", "icon": "postgres"}, {"label": "AWS", "icon": "aws"}, {"label": "Figma", "icon": "figma"}]};

function stackSection() {
  return `<section class="section" id="stack" aria-labelledby="stack-h">
    <div class="wrap">
      <div class="grid fill">
        <div class="span-5 stack-4">
          <h2 id="stack-h">The full stack I build with</h2>
          <p class="t-lead">Typed end to end, from the in-game interface to the database and the AWS account it runs in.</p>
          <p>Also in daily use: Next.js, Node.js, Express, GraphQL, MySQL, MongoDB and Tailwind CSS.</p>
          <p><a class="link" href="#services">See the services</a></p>
        </div>
        <div class="frame frame--split span-6 start-7" data-visual>
          <div class="dg" data-diagram data-dg-still><script type="application/json">${JSON.stringify(RING)}</script></div>
        </div>
      </div>
    </div>
  </section>`;
}

/* ---------- about: line-carries-colour on the surface ground ---------- */

function about() {
  const a = site.about;
  const cv = site.cv;
  const rows = [
    ...cv.experience.filter((e) => !e.period.includes("PLACEHOLDER")),
    ...cv.certifications,
    ...cv.education,
  ]
    .map((e: { role: string; org: string; period: string; body?: string }) => `<li><span class="rows__name">${esc(e.role)}<span class="t-small">${esc(e.org)}</span>${e.body ? `<span class="cv__body">${esc(e.body)}</span>` : ""}</span><span class="rows__value">${esc(e.period)}</span></li>`)
    .join("");
  return `<section class="section ground-surface" id="about" style="--hm: 2" data-moment="line-carries-colour" data-moment-opts='{"from":"base"}' aria-labelledby="about-h">
    <div class="wrap">
      <div class="grid fill">
        <div class="span-5 stack-4">
          <h2 id="about-h">${esc(a.heading)}</h2>
          ${a.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("\n          ")}
          <p class="about__links"><a class="link" href="${site.contact.github}" rel="noreferrer">GitHub</a> <a class="link" href="${site.contact.linkedin}" rel="noreferrer">LinkedIn</a> <a class="link" href="/cv">Read the CV</a></p>
        </div>
        <div class="frame frame--lit span-6 start-7 about__cv" data-visual>
          <p class="t-label muted">Experience</p>
          <ul class="rows">${rows}</ul>
        </div>
      </div>
    </div>
  </section>`;
}

/* ---------- process: steps ---------- */

function processSection() {
  const [s1, s2, s3] = site.process;
  const step = (n: number, s: { title: string; body: string }, panel: string) =>
    `<article class="card card--row span-4 m-nolift">
          <span class="step-num">${n}</span>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.body)}</p>
          <div class="panel panel--flush">${panel}</div>
        </article>`;
  const brief = `<div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max:300px;--ax:max(24px, 50% - 150px);--ay:40px;--ay-sm:24px">
            <div class="ui ui-panel mini-brief" role="img" aria-label="A short brief: a garage script with a plate search, budget £500 to £1,500, needed within a month">
              <div class="mini-brief__row"><span>Building</span><b>FiveM development</b></div>
              <div class="mini-brief__row"><span>Budget</span><b>£500 – £1,500</b></div>
              <div class="mini-brief__row"><span>When</span><b>Within a month</b></div>
              <p class="mini-brief__msg">A garage with plate search and shared keys for our gang system.</p>
            </div></div></div>`;
  const quote = `<div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max:300px;--ax:max(24px, 50% - 150px);--ay:40px;--ay-sm:24px">
            <div class="ui ui-panel mini-brief" role="img" aria-label="A fixed quote: garage script, three items, delivered in three weeks">
              <div class="mini-brief__row"><span>Quote</span><b>Garage script</b></div>
              <div class="mini-brief__row"><span>Includes</span><b>Script, NUI, queries</b></div>
              <div class="mini-brief__row"><span>Timeline</span><b>3 weeks</b></div>
              <div class="mini-brief__row"><span>Price</span><b>Fixed</b></div>
            </div></div></div>`;
  const handover = `<div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max:300px;--ax:max(24px, 50% - 150px);--ay:40px;--ay-sm:24px">
            <div class="ui ui-panel ui-checks" data-ui="checklist">
              <div class="ui-checks__head"><div class="ui-title">Handover</div><span class="ui-spacer"></span><div class="ui-meta" data-checks-count>4 of 4</div></div>
              <div class="ui-checks__bar"><i data-checks-bar style="--k:1"></i></div>
              <ul class="ui-checks__list">
                <li class="ui-check is-done"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Build 3 signed off</span></li>
                <li class="ui-check is-done"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Code in your repo</span></li>
                <li class="ui-check is-done"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Docs on how it works</span></li>
                <li class="ui-check is-done"><span class="ui-check__box">${tick}</span><span class="ui-check__label">Support window agreed</span></li>
              </ul>
            </div></div></div>`;
  return `<section class="section" id="process" style="--hm: 2" aria-labelledby="process-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="process-h">A project in 3 steps. <span class="muted">A fixed quote within 48 hours.</span></h2>
      </div>
      <div class="grid">
        ${step(1, s1, brief)}
        ${step(2, s2, quote)}
        ${step(3, s3, handover)}
      </div>
    </div>
  </section>`;
}

/* ---------- questions ---------- */

function questions() {
  return `<section class="section" id="questions" aria-labelledby="questions-h">
    <div class="wrap">
      <div class="grid">
        <div class="span-5 stack-4">
          <h2 id="questions-h">Questions</h2>
          <p class="muted">The things people ask before they send a brief.</p>
          <p><a class="link" href="#brief">Ask yours in the brief</a></p>
        </div>
        <div class="faq span-6 start-7">
          ${site.faq.map((f) => `<div class="faq__item"><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div>`).join("\n          ")}
        </div>
      </div>
    </div>
  </section>`;
}

/* ---------- brief form ---------- */

const hasDiscord = !/YOUR_|your-discord/.test(site.contact.discordUrl + site.contact.discordHandle);

function channels() {
  const c = site.contact;
  const rows: [string, string, string, string][] = [
    ["gmail", "ic-land", `mailto:${c.email}`, "Email me"],
    ...(hasDiscord ? ([["discord", "ic-land", c.discordUrl, "Message me on Discord"]] as [string, string, string, string][]) : []),
    ["github", "ic-ink", c.github, "See my GitHub"],
    ["linkedin", "", c.linkedin, "Connect on LinkedIn"],
  ];
  return rows
    .map(([id, cls, href, label]) => `<li><span class="ic-tile ic-tile--40"><img class="ic${cls ? " " + cls : ""}" src="/assets/icons/${id}.svg" data-icon="${id}" alt="" width="24" height="24" loading="lazy"></span><a class="link" href="${esc(href)}" rel="noreferrer">${label}</a></li>`)
    .join("\n            ");
}

function brief() {
  const c = site.contact;
  const opts = (list: string[]) => list.map((o) => `<option>${esc(o)}</option>`).join("");
  return `<section class="section" id="brief" aria-labelledby="brief-h">
    <div class="wrap">
      <div class="grid">
        <div class="span-5 stack-4">
          <h2 id="brief-h">Contact and briefs</h2>
          <p>A few lines on what you're building is enough. You'll get a fixed quote ${esc(site.quoteTurnaround)}, with no call unless you want one.</p>
          <ul class="channels">
            ${channels()}
          </ul>
        </div>
        <form class="form span-6 start-7" action="/api/quote" method="post" data-endpoint="/api/quote" data-sent="Your brief is in. You'll have a quote ${esc(site.quoteTurnaround)}." novalidate>
          <div class="field field--full"><label for="f-bundle">Building</label>
            <select id="f-bundle" name="bundle" required aria-describedby="f-bundle-err">${bundles.map((b) => `<option value="${b.id}"${b.id === "fullstack" ? " selected" : ""}>${esc(b.name)}</option>`).join("")}</select>
            <p class="field__error" id="f-bundle-err" hidden>Choose what you're building.</p></div>
            <div class="field"><label for="f-name">Name</label>
              <input id="f-name" name="name" type="text" autocomplete="name" required aria-describedby="f-name-err">
              <p class="field__error" id="f-name-err" hidden>Write your name so I know who to reply to.</p></div>
            <div class="field"><label for="f-contact">Email or Discord username</label>
              <input id="f-contact" name="contact" type="text" autocomplete="email" required aria-describedby="f-contact-err">
              <p class="field__error" id="f-contact-err" hidden>Write an email address or a Discord username.</p></div>
            <div class="field"><label for="f-budget">Budget</label>
              <select id="f-budget" name="budget" aria-describedby="f-budget-err">${opts(c.budgets)}</select>
              <p class="field__error" id="f-budget-err" hidden>Choose a rough budget.</p></div>
            <div class="field"><label for="f-timeline">Needed by</label>
              <select id="f-timeline" name="timeline" aria-describedby="f-timeline-err">${opts(c.timelines)}</select>
              <p class="field__error" id="f-timeline-err" hidden>Choose when you need it.</p></div>
          <div class="field field--full"><label for="f-message">What it should do</label>
            <textarea id="f-message" name="message" rows="4" required aria-describedby="f-message-err"></textarea>
            <p class="field__error" id="f-message-err" hidden>Write a line or two on what you need.</p></div>
          <div class="hp field--full" aria-hidden="true"><label for="f-website">Website</label><input id="f-website" name="website" tabindex="-1" autocomplete="off"></div>
          <div class="btn-row"><button class="btn btn--primary" type="submit">${MAIN_ACTION}</button></div>
          <p class="form__status" role="status" data-form-status></p>
        </form>
      </div>
    </div>
  </section>`;
}

/* ---------- close and footer ---------- */

export function footer(base = "") {
  const year = new Date().getFullYear();
  return `<footer class="footer closing" id="contact" aria-labelledby="close-h">
  <div class="wrap">
    <div class="closing__cta close--type">
      <div class="section-head">
        <h2 id="close-h">Tell me what you're building</h2>
        <p class="t-small muted">A fixed quote ${esc(site.quoteTurnaround)}.</p>
      </div>
      <a class="btn btn--primary btn--xl btn--wide" href="${base}#brief">${MAIN_ACTION}${arrow}</a>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          <a class="nav__logo" href="${base || "#top"}"><span class="mark" data-mark="stack" aria-hidden="true"></span>${esc(site.name)}</a>
          <p class="footer__lede">Game servers and web apps, built whole.</p>
        </div>
        <div class="span-2 footer__col"><h3>Work</h3><ul><li><a href="${base}#work">Releases</a></li><li><a href="${base}#process">How it runs</a></li></ul></div>
        <div class="span-2 footer__col"><h3>Services</h3><ul><li><a href="${base}#services">What I build</a></li><li><a href="${base}#stack">Stack</a></li></ul></div>
        <div class="span-2 footer__col"><h3>About</h3><ul><li><a href="${base}#about">About Tan</a></li><li><a href="/cv">CV</a></li></ul></div>
        <div class="span-2 footer__col"><h3>Contact</h3><ul><li><a href="${base}#questions">Questions</a></li>${hasDiscord ? `<li><a href="${esc(site.contact.discordUrl)}" rel="noreferrer">Discord</a></li>` : ""}<li><a href="${esc(site.contact.github)}" rel="noreferrer">GitHub</a></li></ul></div>
      </div>
      <div class="footer__legal">
        <span>&copy; ${year} ${esc(site.name)}, London</span>
        <div class="socials"></div>
        <span class="t-small muted">Product names and logos are trademarks of their owners</span>
      </div>
    </div>
  </div>
</footer>`;
}

export const scripts = `<script type="module" src="/assets/system.js"></script>
<script type="module" src="/assets/motion/motion.js"></script>
<script type="module" src="/assets/layout/layout.js"></script>
<script type="module" src="/assets/diagrams/mount.js"></script>`;

export const cityScript = `<script type="module" src="/city/city.js"></script>`;

/** Page CSS: only what sits inside a visual or the kit lacks. */
const pageCss = `<style>
  /* app-frame (sections-library.md, app-frame) */
  .app.ui { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); margin-top: var(--s-7); background: var(--u-bg); border: 1px solid var(--u-border); border-radius: var(--u-r); box-shadow: var(--u-shadow); }
  .app > .app__pane { position: relative; min-width: 0; min-height: 0; overflow: hidden; }
  .app > .app__pane + .app__pane { border-left: 1px solid var(--u-line); }
  .app > .app__pane > .ui-panel { width: 100%; border: 0; border-radius: 0; box-shadow: none; }
  .app > .app__pane::after { content: ""; position: absolute; inset: auto 0 0 0; height: 64px; background: linear-gradient(transparent, var(--u-bg)); pointer-events: none; }
  @media (min-width: 1024px) and (max-width: 1279px) { .app.ui { grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); } }
  @media (max-width: 1023px) {
    .app.ui { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); }
    .app > .app__pane--list { max-height: 252px; }
    .app > .app__pane--list::after { display: none; }
    .app .ui-win__side { display: none; }
    .app .ui-win__body { grid-template-columns: minmax(0, 1fr); }
    .app > .app__pane + .app__pane { border-left: 0; border-top: 1px solid var(--u-line); }
  }
  @media (max-width: 639px) {
    .app.ui { grid-template-rows: minmax(0, 1fr); }
    .app > .app__pane--list { display: none; }
    .app > .app__pane + .app__pane { border-top: 0; }
  }
  /* card groups */
  #services .panel { --p-h: 300px; }
  #process .panel { --p-h: 300px; }
  @media (max-width: 639px) { #services .panel { --p-h: 170px; } #process .panel { --p-h: 280px; } }
  /* the hero window sits on the frame's shader ground */
  /* the live city (city/city.ts) */
  .city { position: relative; overflow: hidden; border-radius: var(--r-lg); background: #161c1a; border: 1px solid var(--line); isolation: isolate; }
  .city > .city__poster, .city > .city__canvas { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
  .city > .city__canvas { cursor: grab; touch-action: pan-y; }
  .city.is-live > .city__poster { opacity: 0; transition: opacity .6s ease; pointer-events: none; }
  .city__hud { position: absolute; z-index: 2; top: var(--s-4); left: var(--s-4); display: grid; gap: var(--s-3); padding: var(--s-4); width: 232px;
    background: color-mix(in oklab, #0f1413 88%, transparent); border: 1px solid color-mix(in oklab, var(--ink) 14%, transparent); border-radius: var(--r-md); color: var(--ink); }
  .city__title { margin: 0; font-size: var(--t-label); }
  .city__stats { margin: 0; display: grid; gap: 6px; }
  .city__stats div { display: flex; justify-content: space-between; align-items: baseline; gap: var(--s-3); }
  .city__stats dt { font-size: var(--t-label); color: var(--muted); }
  .city__stats dd { margin: 0; font: 500 15px/1.2 var(--font-mono); font-variant-numeric: tabular-nums; }
  .city__toggle { display: flex; align-items: center; gap: var(--s-3); min-height: 44px; margin: 0 -4px -4px; padding: 0 4px; background: none; border: 0; color: var(--ink); font: 500 var(--t-small) var(--font-text); cursor: pointer; }
  .city__switch { width: 34px; height: 20px; border-radius: 10px; background: color-mix(in oklab, var(--ink) 22%, transparent); position: relative; transition: background .2s ease; flex: none; }
  .city__switch::after { content: ""; position: absolute; top: 3px; left: 3px; width: 14px; height: 14px; border-radius: 50%; background: var(--ink); transition: transform .2s cubic-bezier(.22,1,.36,1); }
  .city__toggle[aria-pressed="true"] .city__switch { background: var(--accent); }
  .city__toggle[aria-pressed="true"] .city__switch::after { transform: translateX(14px); background: #161c1a; }
  .city__feed { position: absolute; z-index: 2; left: var(--s-4); bottom: var(--s-4); margin: 0; padding: 0; list-style: none; display: grid; gap: 4px; width: 232px; font: 400 12px/1.4 var(--font-mono); color: var(--ink); }
  .city__feed li { display: grid; grid-template-columns: 1fr auto auto; gap: 10px; padding: 4px 8px; border-radius: 6px; background: color-mix(in oklab, #0f1413 80%, transparent); animation: city-in .4s cubic-bezier(.22,1,.36,1); }
  .city__feed li { background: color-mix(in oklab, #0f1413 90%, transparent); }
  .city__feed li:nth-child(n+3) { color: var(--muted); }
  .city__feed li span:nth-child(2) { color: var(--muted); }
  .city__feed li b { font-weight: 500; color: var(--accent); }
  @keyframes city-in { from { opacity: 0; transform: translateY(6px); } }
  .city__tag { position: absolute; z-index: 3; top: 0; left: 0; margin: 0; pointer-events: none; translate: -50% -100%; white-space: nowrap; padding: 6px 10px; border-radius: 8px; font: 500 12px/1.3 var(--font-mono); background: var(--accent); color: #161c1a; }
  .city__help { margin: 0; padding-top: var(--s-3); border-top: 1px solid color-mix(in oklab, var(--ink) 12%, transparent); font-size: var(--t-label); line-height: 1.4; color: var(--muted); }
  .city__start { position: absolute; z-index: 3; left: 50%; top: 62%; translate: -50% -50%; background: #161c1a; }
  .city__pause { position: absolute; z-index: 2; right: var(--s-4); bottom: var(--s-4); width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; border: 1px solid color-mix(in oklab, var(--ink) 18%, transparent); background: color-mix(in oklab, #0f1413 85%, transparent); color: var(--ink); cursor: pointer; }
  .city__pause svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .city__pause .i-play { display: none; fill: currentColor; stroke: none; }
  .city__pause[data-state="paused"] .i-pause { display: none; } .city__pause[data-state="paused"] .i-play { display: block; }
  .city:not(.is-live) :is(.city__pause, .city__help, .city__toggle) { display: none; }
  @media (max-width: 1023px) { .city__help { display: none; } }
  @media (max-width: 639px) { .city__hud { width: auto; right: var(--s-4); padding: var(--s-3); } .city__stats { grid-auto-flow: column; } .city__stats div { display: grid; } .city__feed { display: none; } }
  /* proof facts under the statement */
  #proof .proof__facts { margin-top: var(--s-8); max-width: 840px; }
  #proof .t-label { margin: 0 0 var(--s-5); font-family: var(--font-text); letter-spacing: 0; }
  /* about: the CV beside the words */
  .about__cv { display: block; align-self: stretch; padding: var(--s-7); }
  .about__cv .rows { margin-top: var(--s-4); }
  .about__cv .cv__body { font-weight: 400; font-size: var(--t-body); margin-top: var(--s-2); }
  .about__cv .rows__name { display: flex; flex-direction: column; gap: 2px; }
  .about__links { display: flex; flex-wrap: wrap; gap: var(--s-5); }
  /* the small brief and quote cards in the steps */
  .mini-brief { padding: 16px; display: grid; gap: 10px; font-size: 13px; color: var(--u-ink); }
  .mini-brief__row { display: flex; justify-content: space-between; gap: 12px; padding-bottom: 10px; border-bottom: 1px solid var(--u-line); }
  .mini-brief__row span { color: var(--u-muted, inherit); opacity: .75; }
  .mini-brief__row b { font-weight: 500; }
  .mini-brief__msg { margin: 0; line-height: 1.5; }
  /* the form's two-up rows and its honeypot */
  #brief .field textarea { min-height: 280px; }
  @media (max-width: 639px) { #brief .field textarea { min-height: 120px; } .channels { grid-template-columns: 1fr 1fr; } }
  @media (min-width: 640px) and (max-width: 1279px) { #process { --h: 2; } }
  @media (min-width: 1024px) and (max-width: 1279px) { #questions .faq { grid-column: 5 / -1; } #questions .span-5 { grid-column: 1 / 5; } }
  .channels { list-style: none; margin: var(--s-5) 0 0; padding: 0; display: grid; gap: var(--s-4); }
  .channels li { display: flex; align-items: center; gap: var(--s-4); }
  .hp { position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden; }
</style>`;

export function homePage() {
  return `<!doctype html>
<html lang="en-GB" data-type="software" data-radius="soft" data-ground="sand" data-buttons="solid" data-motion>
<head>
${head({ title: site.title, description: site.description })}
${pageCss}
</head>
<body>
<!-- type: software
     deal: hero split, nav nav-centre, close close-type, footer footer-columns, rhythm surface-pairs, buttons solid, mark stack, ground sand
     effect: the live Three.js city in the hero (city/city.ts); card ground silk-folds (#services)
     moments: word-highlight (#proof), line-carries-colour (#about) -->
${nav()}
<main id="top">
  ${hero()}
  ${work()}
  ${services()}
  ${proof()}
  ${stackSection()}
  ${about()}
  ${questions()}
  ${processSection()}
  ${brief()}
</main>
${footer()}
${scripts}
${cityScript}
</body>
</html>`;
}
