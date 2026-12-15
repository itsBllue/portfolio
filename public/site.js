// Small, dependency-free behaviour for the site: theme toggle, nav state, hero typewriter,
// section reveal and the brief form. Rules for motion come from docs/DESIGN.md.
const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* theme: OS by default, the toggle overrides and is remembered */
const themeBtn = document.querySelector("[data-theme-toggle]");
const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
const labelTheme = () => themeBtn && themeBtn.setAttribute("aria-label", isDark() ? "Switch to light mode" : "Switch to dark mode");
labelTheme();
themeBtn?.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  labelTheme();
});

/* nav: surface once scrolled 24px */
const nav = document.querySelector(".nav");
const onScroll = () => nav?.classList.toggle("is-scrolled", scrollY > 24);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* hero typewriter: 85ms per char, hold 1.6s, delete 45ms per char, pause 300ms */
const word = document.querySelector("[data-typed]");
if (word && !reduced) {
  const words = JSON.parse(word.dataset.typed);
  let i = 0;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  (async () => {
    await wait(1600);
    for (;;) {
      const cur = words[i];
      for (let n = cur.length; n >= 0; n--) { word.textContent = cur.slice(0, n); await wait(45); }
      await wait(300);
      i = (i + 1) % words.length;
      const next = words[i];
      for (let n = 1; n <= next.length; n++) { word.textContent = next.slice(0, n); await wait(85); }
      await wait(1600);
    }
  })();
}

/* scroll moment 1: services rows rise once, in turn */
const rows = document.querySelectorAll("[data-rows] > li");
if (!reduced && "IntersectionObserver" in window) {
  root.classList.add("js");
  rows.forEach((el, i) => el.style.setProperty("--i", i));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }, { rootMargin: "0px 0px -8% 0px" });
  rows.forEach((el) => io.observe(el));
}

/* scroll moment 3: the proof statement fills in word by word (the city camera is moment 2, in city/city.ts) */
const fill = document.querySelector("[data-fill]");
if (fill && !reduced) {
  const words = [...fill.querySelectorAll(".w")];
  const update = () => {
    const r = fill.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (innerHeight * 0.5 + r.height * 0.5)));
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle("is-on", i < n));
  };
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
}

/* nav: mark the section on screen */
const navLinks = [...document.querySelectorAll('.nav__links a[href^="#"]:not(.nav__cta)')];
if (navLinks.length && "IntersectionObserver" in window) {
  const byId = new Map(navLinks.map((a) => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) byId.get(e.target.id)?.setAttribute("aria-current", String(e.isIntersecting));
  }, { rootMargin: "-35% 0px -55% 0px" });
  byId.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}

/* cyanotype prints: on touch screens, expose the print in the middle of the viewport */
if (matchMedia("(hover: none)").matches && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) e.target.classList.toggle("is-exposed", e.isIntersecting);
  }, { rootMargin: "-40% 0px -40% 0px" });
  document.querySelectorAll(".print").forEach((el) => io.observe(el));
}

/* brief form */
const form = document.querySelector("form[data-endpoint]");
if (form) {
  const status = form.querySelector("[data-form-status]");
  const say = (msg, err = false) => { status.textContent = msg; status.classList.toggle("is-error", err); };
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    let first = null;
    for (const el of form.querySelectorAll("[required]")) {
      const ok = el.value.trim() !== "";
      el.setAttribute("aria-invalid", String(!ok));
      const msg = document.getElementById(el.getAttribute("aria-describedby"));
      if (msg) msg.hidden = ok;
      if (!ok && !first) first = el;
    }
    if (first) { first.focus(); say("Check the highlighted fields.", true); return; }
    const btn = form.querySelector("[type=submit]");
    btn.disabled = true;
    say("Sending…");
    try {
      const res = await fetch(form.dataset.endpoint, { method: "POST", body: new FormData(form) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      say(form.dataset.sent);
    } catch {
      say("That didn't send. Email me instead and I'll reply just as fast.", true);
    } finally {
      btn.disabled = false;
    }
  });
}
