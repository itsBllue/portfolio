/**
 * The home page, rendered as plain HTML from content/site.ts and served by app/route.ts.
 * Look and rules: docs/DESIGN.md ("Cyanotype"). Styles: public/css/tokens.css + site.css.
 * Behaviour: public/site.js (theme, typewriter, reveal, form) and public/city/city.js (the 3D city).
 */
import { bundles, site } from "@/content/site";

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Lucide icons (1.5px stroke, 18px), inlined so nothing extra loads. */
const lucide: Record<string, string> = {
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  down: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  out: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
};
export const icon = (name: string) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${lucide[name]}</svg>`;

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
<meta name="theme-color" content="#C5CAE4" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0E1024" media="(prefers-color-scheme: dark)">
<link rel="canonical" href="${site.url}${path}">
<script>try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="preload" href="/fonts/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/instrument-serif-latin-400-italic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/instrument-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/tokens.css">
<link rel="stylesheet" href="/css/site.css">`;
}

/** Selected work shows only projects that have a live URL. With none, the section, its nav link and its number are skipped. */
const shownWork = site.work.filter((w) => w.url);

const navLinks = [
  ...(shownWork.length ? [{ href: "#work", label: "work" }] : []),
  { href: "#services", label: "services" },
  { href: "#about", label: "about" },
  { href: "#brief", label: "contact", cta: true },
];

export function nav(base = "") {
  return `<a class="skip" href="#top">Skip to content</a>
<header class="nav">
  <div class="wrap wrap--wide nav__bar">
    <a class="nav__logo" href="${base || "#top"}">tan.</a>
    <nav class="nav__links" aria-label="Main">
      ${navLinks.map((l) => `<a${l.cta ? ' class="nav__cta"' : ""} href="${base}${l.href}">${l.label}</a>`).join("\n      ")}
      <button class="theme" type="button" data-theme-toggle aria-label="Switch to dark mode">◐</button>
    </nav>
  </div>
</header>`;
}

/** A numbered section heading: `01  What I build`. */
const secHead = (n: number, id: string, title: string, sub?: string) => `<div class="sec-head">
        <p class="mono">${String(shownWork.length ? n : n - 1).padStart(2, "0")}</p>
        <h2 id="${id}">${title}</h2>${sub ? `\n        <p>${sub}</p>` : ""}
      </div>`;

/* ---------- hero ---------- */

function hero() {
  const h = site.hero;
  const [first] = h.typed;
  return `<section class="hero" aria-labelledby="hero-h">
    <div class="hero__content wrap wrap--wide">
      ${site.availability.open ? `<p class="badge badge--on">${esc(site.availability.text)}</p>` : ""}
      <h1 id="hero-h">
        <span class="hero__name">${esc(h.name)}</span>
        <span class="hero__line" aria-hidden="true">${esc(h.lineStart)} <span class="hero__word" data-typed='${esc(JSON.stringify(h.typed))}'>${esc(first)}</span><span class="caret">|</span></span>
        <span class="hero__line hero__static">${esc(h.staticLine)}</span>
      </h1>
      <p class="lead">${esc(h.intro)}</p>
      <div class="row">
        <a class="btn btn--primary" href="#brief">${MAIN_ACTION}</a>
        <a class="link" href="#services">What I build ↓</a>
      </div>
    </div>
    <div class="city" data-city role="group" aria-label="A live 3D city in Three.js: ${esc(h.city.label)}">
      <img class="city__poster" src="/city/poster.jpg" alt="A low-poly city at night in shades of blue, its streets full of glowing markers" width="1040" height="650" fetchpriority="high">
      <div class="city__hud">
        <p class="city__title">System live</p>
        <dl class="city__stats">
          <div><dt>Users online</dt><dd data-city-players>214</dd></div>
          <div><dt>Avg query</dt><dd data-city-query>2.8 ms</dd></div>
          <div><dt>Events/s</dt><dd data-city-eps>38</dd></div>
        </dl>
        <button class="city__toggle" type="button" aria-pressed="false" data-city-peak><span class="city__switch" aria-hidden="true"></span>Peak hour</button>
        <p class="city__help">Drag to turn the city. Click a user to follow them.</p>
      </div>
      <ol class="city__feed" aria-hidden="true" data-city-feed></ol>
      <p class="city__tag" role="status" hidden data-city-tag></p>
      <button class="city__start btn" type="button" hidden data-city-start>Start the live city</button>
      <button class="city__pause" type="button" aria-label="Pause the city" data-city-pause data-state="playing"><svg viewBox="0 0 16 16" aria-hidden="true"><path class="i-pause" d="M5 3.5v9M11 3.5v9"/><path class="i-play" d="M5 3l8 5-8 5z"/></svg></button>
    </div>
    <ul class="hero__strip mono wrap wrap--wide" aria-label="At a glance">${h.strip.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
  </section>`;
}

/* ---------- selected work ---------- */

function work() {
  if (!shownWork.length) return "";
  const cards = shownWork
    .map((w, i) => {
      const inner = `<div class="print"><img src="${esc(w.image)}" alt="${esc(w.alt)}" width="1440" height="900" loading="lazy"></div>
          <p class="card__meta mono">${String(i + 1).padStart(2, "0")} — ${esc(w.meta)} — ${esc(w.year)}</p>
          <h3>${esc(w.title)}</h3>
          <p>${esc(w.body)}</p>
          <p class="badge">${esc(w.status)}</p>`;
      return `<li><a class="card" href="${esc(w.url)}" target="_blank" rel="noopener">${inner}</a></li>`;
    })
    .join("\n        ");
  return `<section id="work" aria-labelledby="work-h">
    <div class="wrap">
      ${secHead(1, "work-h", "Selected work", "Something I built from a blank page.")}
      <ul class="cards">
        ${cards}
      </ul>
    </div>
  </section>`;
}

/* ---------- services ---------- */

function services() {
  const items = bundles
    .map(
      (b, i) => `<li>
          <span class="mono">${String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3>${esc(b.title)}</h3>
            <p>${esc(b.line)}</p>
            <ul class="tags" aria-label="Tools">${b.skills.map((s) => `<li class="badge">${esc(s)}</li>`).join("")}</ul>
          </div>
        </li>`,
    )
    .join("\n        ");
  return `<section id="services" aria-labelledby="services-h">
    <div class="wrap">
      ${secHead(2, "services-h", "What I build", "One script or a whole product.")}
      <ol class="list" data-rows>
        ${items}
      </ol>
    </div>
  </section>`;
}

/* ---------- proof ---------- */

function proof() {
  const { statement: text, highlight } = site.proof;
  const at = text.indexOf(highlight);
  const words = (t: string, tag?: string) =>
    t.split(/\s+/).filter(Boolean).map((w) => (tag ? `<strong class="w">${esc(w)}</strong>` : `<span class="w">${esc(w)}</span>`)).join(" ");
  const statement = at < 0 ? words(text) : [words(text.slice(0, at)), words(highlight, "strong"), words(text.slice(at + highlight.length))].filter(Boolean).join(" ");
  const facts = site.proof.facts
    .map((f) => `<li><span>${esc(f.label)}</span><span class="mono">${esc(f.detail)}</span></li>`)
    .join("");
  return `<section id="proof" aria-labelledby="proof-h">
    <div class="wrap">
      ${secHead(3, "proof-h", "Track record")}
      <p class="statement" data-fill>${statement}</p>
      <ul class="facts">${facts}</ul>
    </div>
  </section>`;
}

/* ---------- process ---------- */

function processSection() {
  const steps = site.process
    .map(
      (s, i) => `<li>
          <span class="mono">${String(i + 1).padStart(2, "0")}</span>
          <div><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p></div>
        </li>`,
    )
    .join("\n        ");
  return `<section id="process" aria-labelledby="process-h">
    <div class="wrap">
      ${secHead(4, "process-h", "How a project runs", `A fixed quote ${esc(site.quoteTurnaround)}.`)}
      <ol class="list">
        ${steps}
      </ol>
    </div>
  </section>`;
}

/* ---------- about ---------- */

type Entry = { role: string; org: string; period: string; body?: string };

/** Experience rows: mono dates on the left, hairlines between (DESIGN.md, Tables). */
export const cvTable = (entries: Entry[]) => `<ul class="cv-table">${entries
  .map(
    (e) =>
      `<li><span class="mono">${esc(e.period)}</span><div><span>${esc(e.role)}</span> <span class="muted">· ${esc(e.org)}</span>${e.body ? `<p>${esc(e.body)}</p>` : ""}</div></li>`,
  )
  .join("")}</ul>`;

function about() {
  const a = site.about;
  const cv = site.cv;
  const rows = [...cv.experience.filter((e) => !e.period.includes("PLACEHOLDER")), ...cv.certifications, ...cv.education];
  return `<section id="about" aria-labelledby="about-h">
    <div class="wrap">
      ${secHead(5, "about-h", esc(a.heading))}
      <div class="about">
        <div class="about__photo print"><img src="${esc(a.photo)}" alt="${esc(a.photoAlt)}" width="240" height="240" loading="lazy"></div>
        <div class="about__body">
          ${a.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("\n          ")}
          <p class="row"><a class="link" href="${site.contact.github}" rel="noreferrer">GitHub</a><a class="link" href="${site.contact.linkedin}" rel="noreferrer">LinkedIn</a><a class="link" href="/cv">Read the CV</a></p>
        </div>
      </div>
      ${cvTable(rows)}
    </div>
  </section>`;
}

/* ---------- questions ---------- */

function questions() {
  return `<section id="questions" aria-labelledby="questions-h">
    <div class="wrap">
      ${secHead(6, "questions-h", "Questions", "The things people ask before they send a brief.")}
      <div class="faq">
        ${site.faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("\n        ")}
      </div>
    </div>
  </section>`;
}

/* ---------- brief form ---------- */

function brief() {
  const c = site.contact;
  const opts = (list: string[]) => list.map((o) => `<option>${esc(o)}</option>`).join("");
  return `<section id="brief" aria-labelledby="brief-h">
    <div class="wrap">
      ${secHead(7, "brief-h", "Send a brief", `A few lines on what you're building is enough. You'll get a fixed quote ${esc(site.quoteTurnaround)}, with no call unless you want one.`)}
      <form class="form" action="/api/quote" method="post" data-endpoint="/api/quote" data-sent="Your brief is in. You'll have a quote ${esc(site.quoteTurnaround)}." novalidate>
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
          <select id="f-budget" name="budget">${opts(c.budgets)}</select></div>
        <div class="field"><label for="f-timeline">Needed by</label>
          <select id="f-timeline" name="timeline">${opts(c.timelines)}</select></div>
        <div class="field field--full"><label for="f-message">What it should do</label>
          <textarea id="f-message" name="message" rows="5" required aria-describedby="f-message-err"></textarea>
          <p class="field__error" id="f-message-err" hidden>Write a line or two on what you need.</p></div>
        <div class="hp" aria-hidden="true"><label for="f-website">Website</label><input id="f-website" name="website" tabindex="-1" autocomplete="off"></div>
        <div><button class="btn btn--primary" type="submit">${MAIN_ACTION}</button></div>
        <p class="form__status" role="status" data-form-status></p>
      </form>
      <ul class="channels">
        <li><a class="link" href="mailto:${esc(c.email)}">${icon("mail")}Email me</a></li>
        <li class="channels__text">${icon("chat")}Discord: <span class="mono">${esc(c.discordHandle)}</span></li>
        <li><a class="link" href="${esc(c.github)}" rel="noreferrer">${icon("github")}GitHub</a></li>
        <li><a class="link" href="${esc(c.linkedin)}" rel="noreferrer">${icon("linkedin")}LinkedIn</a></li>
      </ul>
    </div>
  </section>`;
}

/* ---------- footer ---------- */

export function footer(base = "") {
  return `<footer class="footer">
  <div class="wrap wrap--wide">
    <p class="mono muted">&copy; ${new Date().getFullYear()} ${esc(site.name)}, London</p>
    <nav class="mono" aria-label="Footer">
      <a href="${base}#services">Services</a>
      <a href="${base}#about">About</a>
      <a href="/cv">CV</a>
      <a href="${base}#brief">Contact</a>
    </nav>
  </div>
</footer>`;
}

export const scripts = `<script type="module" src="/site.js"></script>`;
const cityScript = `<script type="module" src="/city/city.js"></script>`;

export function homePage() {
  return `<!doctype html>
<html lang="en-GB">
<head>
${head({ title: site.title, description: site.description })}
</head>
<body>
${nav()}
<main id="top">
  ${hero()}
  ${work()}
  ${services()}
  ${proof()}
  ${processSection()}
  ${about()}
  ${questions()}
  ${brief()}
</main>
${footer()}
${scripts}
${cityScript}
</body>
</html>`;
}
