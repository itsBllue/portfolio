/**
 * The hero scene: an isometric workshop drawn as a cyanotype blueprint (white lines on ultramarine).
 * It draws itself on load, the monitor cycles through what Tan builds, and the camera eases in as
 * the hero scrolls away (scroll moment 2, docs/DESIGN.md). Lines only: no lights, shadows or textures
 * except the monitor screen, so it stays cheap.
 *
 * Bundled by esbuild to public/scene/scene.js (npm run build:scene). Phones, reduced motion and
 * software WebGL get the poster first and a button to start.
 */
import { BufferGeometry, CanvasTexture, Float32BufferAttribute, Group, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, OrthographicCamera, PlaneGeometry, SRGBColorSpace, Scene, Vector3, WebGLRenderer } from "three";

const INK = 0xc5cae4; // periwinkle line
const GROUND = 0x2433c4; // ultramarine paper
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- drawing parts as line segments ---------- */

type Seg = number[]; // x1 y1 z1 x2 y2 z2 ...

/** The 12 edges of a box centred at (x, y, z). */
function box(x: number, y: number, z: number, w: number, h: number, d: number): Seg {
  const [a, b, c] = [w / 2, h / 2, d / 2];
  const p = (sx: number, sy: number, sz: number) => [x + sx * a, y + sy * b, z + sz * c];
  const v = [p(-1, -1, -1), p(1, -1, -1), p(1, -1, 1), p(-1, -1, 1), p(-1, 1, -1), p(1, 1, -1), p(1, 1, 1), p(-1, 1, 1)];
  const e = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
  return e.flatMap(([i, j]) => [...v[i], ...v[j]]);
}

/** A circle in the XZ plane. */
function ring(x: number, y: number, z: number, r: number, n = 20): Seg {
  const out: Seg = [];
  for (let i = 0; i < n; i++) {
    const t1 = (i / n) * Math.PI * 2;
    const t2 = ((i + 1) / n) * Math.PI * 2;
    out.push(x + Math.cos(t1) * r, y, z + Math.sin(t1) * r, x + Math.cos(t2) * r, y, z + Math.sin(t2) * r);
  }
  return out;
}
function cylinder(x: number, y: number, z: number, r: number, h: number, n = 20): Seg {
  const out = [...ring(x, y, z, r, n), ...ring(x, y + h, z, r, n)];
  for (let i = 0; i < 4; i++) {
    const t = (i / 4) * Math.PI * 2;
    out.push(x + Math.cos(t) * r, y, z + Math.sin(t) * r, x + Math.cos(t) * r, y + h, z + Math.sin(t) * r);
  }
  return out;
}
const line = (...p: number[]): Seg => p;

/** Dimension line with end ticks, the drafting detail that makes it read as a blueprint. */
function dimension(x1: number, z1: number, x2: number, z2: number, y = 0): Seg {
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz) || 1;
  const nx = (-dz / len) * 0.25;
  const nz = (dx / len) * 0.25;
  return [x1, y, z1, x2, y, z2, x1 - nx, y, z1 - nz, x1 + nx, y, z1 + nz, x2 - nx, y, z2 - nz, x2 + nx, y, z2 + nz];
}

function grid(size: number, step: number): Seg {
  const out: Seg = [];
  for (let i = -size; i <= size + 1e-6; i += step) {
    out.push(i, 0, -size, i, 0, size, -size, 0, i, size, 0, i);
  }
  return out;
}

/* the workshop, in drawing order. y = 0 is the floor, the desk top is at y = 3. */
const DESK_Y = 3;
const parts: { name: string; seg: Seg }[] = [
  { name: "floor", seg: grid(7, 1) },
  {
    name: "desk",
    seg: [
      ...box(0, DESK_Y - 0.15, 0, 8, 0.3, 4),
      ...box(-3.6, DESK_Y / 2 - 0.15, -1.6, 0.3, DESK_Y - 0.3, 0.3),
      ...box(3.6, DESK_Y / 2 - 0.15, -1.6, 0.3, DESK_Y - 0.3, 0.3),
      ...box(-3.6, DESK_Y / 2 - 0.15, 1.6, 0.3, DESK_Y - 0.3, 0.3),
      ...box(3.6, DESK_Y / 2 - 0.15, 1.6, 0.3, DESK_Y - 0.3, 0.3),
    ],
  },
  {
    name: "monitor",
    seg: [
      ...box(0, DESK_Y + 2.1, -1, 4.2, 2.6, 0.2),
      ...box(0, DESK_Y + 0.45, -1, 0.35, 0.9, 0.25),
      ...box(0, DESK_Y + 0.06, -1, 1.5, 0.12, 0.8),
    ],
  },
  {
    name: "keyboard",
    seg: (() => {
      const out = box(-0.2, DESK_Y + 0.08, 0.8, 3.2, 0.16, 1.1);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 11; c++) out.push(...box(-1.5 + c * 0.27, DESK_Y + 0.2, 0.46 + r * 0.25, 0.2, 0.08, 0.2));
      return out;
    })(),
  },
  { name: "mouse", seg: box(2.2, DESK_Y + 0.08, 0.9, 0.45, 0.16, 0.7) },
  { name: "mug", seg: [...cylinder(-3, DESK_Y, 0.3, 0.32, 0.55), ...line(-2.68, DESK_Y + 0.4, 0.3, -2.4, DESK_Y + 0.4, 0.3, -2.4, DESK_Y + 0.4, 0.3, -2.4, DESK_Y + 0.15, 0.3)] },
  {
    name: "lamp",
    seg: [
      ...cylinder(3.2, DESK_Y, -1.2, 0.4, 0.12),
      ...line(3.2, DESK_Y + 0.12, -1.2, 3.2, DESK_Y + 1.7, -1.2),
      ...line(3.2, DESK_Y + 1.7, -1.2, 2.3, DESK_Y + 2.4, -0.6),
      ...box(2.15, DESK_Y + 2.45, -0.5, 0.8, 0.25, 0.5),
    ],
  },
  {
    name: "plant",
    seg: [
      ...cylinder(-3.2, DESK_Y, -1.3, 0.4, 0.55),
      ...line(-3.2, DESK_Y + 0.55, -1.3, -3.4, DESK_Y + 1.5, -1.3, -3.2, DESK_Y + 0.55, -1.3, -2.8, DESK_Y + 1.4, -1.3, -3.2, DESK_Y + 0.55, -1.3, -3.25, DESK_Y + 1.8, -1.2),
      ...line(-3.4, DESK_Y + 1.5, -1.3, -3.75, DESK_Y + 1.35, -1.3, -3.4, DESK_Y + 1.5, -1.3, -3.3, DESK_Y + 1.15, -1.3),
      ...line(-2.8, DESK_Y + 1.4, -1.3, -2.45, DESK_Y + 1.3, -1.3, -2.8, DESK_Y + 1.4, -1.3, -2.85, DESK_Y + 1.1, -1.3),
    ],
  },
  { name: "dimensions", seg: [...dimension(-4, 2.6, 4, 2.6), ...dimension(4.7, -2, 4.7, 2)] },
];

/* ---------- the monitor screen ---------- */

const SCREEN = { w: 3.8, h: 2.2, px: 640 };
const FALLBACK = ["Web apps", "APIs and databases", "AWS hosting", "3D and interactive"];

function makeScreen(labels: string[]) {
  const canvas = document.createElement("canvas");
  canvas.width = SCREEN.px;
  canvas.height = Math.round((SCREEN.px * SCREEN.h) / SCREEN.w);
  const ctx = canvas.getContext("2d")!;
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  let index = 0;
  let typed = 0;
  let input: string | null = null; // text the visitor is typing on the keyboard, or null when idle
  let note: string | null = null; // a short message from a click, shown instead of the cycling label

  const draw = () => {
    const { width: w, height: h } = canvas;
    ctx.fillStyle = "#0e1024";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(197,202,228,.5)";
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.fillStyle = "#8c98ff";
    ctx.font = '24px "JetBrains Mono", monospace';
    ctx.fillText(input === null ? "tan@workshop ~ build" : "tan@workshop ~ type", 40, 62);
    if (input !== null) {
      ctx.fillStyle = "#e4e6f5";
      ctx.font = '400 56px "Instrument Serif", Georgia, serif';
      const line = `> ${input}`;
      ctx.fillText(line, 40, h / 2 + 24);
      ctx.fillStyle = "#8c98ff";
      ctx.fillRect(44 + ctx.measureText(line).width, h / 2 - 22, 5, 56);
      ctx.fillStyle = "rgba(197,202,228,.55)";
      ctx.font = '22px "JetBrains Mono", monospace';
      ctx.fillText("enter: start a brief  esc: stop", 40, h - 44);
      tex.needsUpdate = true;
      return;
    }
    ctx.fillStyle = "#e4e6f5";
    ctx.font = '400 66px "Instrument Serif", Georgia, serif';
    const text = note ?? labels[index].slice(0, typed);
    if (note !== null) ctx.font = '400 44px "Instrument Serif", Georgia, serif';
    ctx.fillText(text, 40, h / 2 + 30);
    ctx.fillStyle = "#8c98ff";
    ctx.fillRect(44 + ctx.measureText(text).width, h / 2 - 22, 5, 62);
    ctx.fillStyle = "rgba(197,202,228,.55)";
    ctx.font = '22px "JetBrains Mono", monospace';
    ctx.fillText(`${String(index + 1).padStart(2, "0")} / ${String(labels.length).padStart(2, "0")}`, 40, h - 44);
    tex.needsUpdate = true;
  };

  /** Types the current label, then moves to the next. Call with the elapsed seconds. */
  let acc = 0;
  const step = (dt: number) => {
    if (input !== null || note !== null) return;
    acc += dt;
    const full = labels[index].length;
    if (typed < full && acc > 0.07) { acc = 0; typed++; draw(); }
    else if (typed >= full && acc > 2.4) { acc = 0; index = (index + 1) % labels.length; typed = 0; draw(); }
  };
  typed = labels[0].length;
  draw();
  // the mono and serif fonts may not be loaded yet; redraw once they are
  void document.fonts?.load('24px "JetBrains Mono"').then(() => document.fonts.load('66px "Instrument Serif"')).then(draw);
  const setInput = (text: string | null) => { input = text; draw(); };
  const setNote = (text: string | null) => { note = text; draw(); };
  return { tex, step, setInput, setNote };
}

/* ---------- the scene ---------- */

export function mountScene(host: HTMLElement) {
  const canvas = document.createElement("canvas");
  canvas.className = "scene__canvas";
  canvas.setAttribute("aria-hidden", "true");
  host.prepend(canvas);

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true });
  } catch {
    canvas.remove();
    return null; // the poster stays
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(GROUND);

  const scene = new Scene();
  const world = new Group();
  scene.add(world);

  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  camera.position.set(11, 9, 11);
  camera.lookAt(0, 2.4, 0);

  /* line parts, each drawn on in turn */
  const drawn = parts.map((p, i) => {
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(p.seg, 3));
    const mat = new LineBasicMaterial({ color: INK, transparent: true, opacity: p.name === "floor" ? 0.28 : p.name === "dimensions" ? 0.6 : 0.95 });
    const obj = new LineSegments(geo, mat);
    world.add(obj);
    return { obj, mat, base: mat.opacity, total: p.seg.length / 3, start: i * 0.32, dur: 0.9 };
  });
  const named = Object.fromEntries(parts.map((p, i) => [p.name, { ...drawn[i], seg: p.seg }]));
  /* reactions: steam over the mug, a light cone from the lamp, leaves that grow on the plant */
  const extra = (seg: Seg) => {
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(seg, 3));
    const mat = new LineBasicMaterial({ color: INK, transparent: true, opacity: 0 });
    world.add(new LineSegments(geo, mat));
    return { geo, mat, total: seg.length / 3 };
  };
  const STEAM = [0, 1, 2].map((k) => ({ x: -3.15 + k * 0.15, z: 0.3, k }));
  const steamSeg = (t: number) =>
    STEAM.flatMap(({ x, z, k }) => {
      const out: Seg = [];
      for (let i = 0; i < 11; i++) {
        const y1 = DESK_Y + 0.6 + i * 0.12;
        const y2 = y1 + 0.12;
        const w = (y: number) => x + Math.sin(y * 4 + t * 2 + k * 2) * 0.1;
        out.push(w(y1), y1, z, w(y2), y2, z);
      }
      return out;
    });
  const steam = extra(steamSeg(0));
  const cone = extra([
    ...ring(1.3, DESK_Y + 0.03, 0.5, 1.1, 28),
    ...ring(1.3, DESK_Y + 0.03, 0.5, 0.55, 20),
    ...[0, 1, 2, 3].flatMap((i) => [2.15, DESK_Y + 2.3, -0.5, 1.3 + Math.cos((i / 4) * Math.PI * 2) * 1.1, DESK_Y + 0.03, 0.5 + Math.sin((i / 4) * Math.PI * 2) * 1.1]),
  ]);
  const leaves = extra(
    [[-3.4, 1.5], [-2.8, 1.4], [-3.25, 1.8]].flatMap(([tx, ty]) =>
      [0.45, 0.75, 1].flatMap((f) => {
        const px = -3.2 + (tx + 3.2) * f;
        const py = DESK_Y + 0.55 + (ty - 0.55) * f;
        return [px, py, -1.3, px - 0.4, py + 0.18, -1.3, px, py, -1.3, px + 0.4, py + 0.18, -1.3];
      }),
    ),
  );
  const isDark = () => (document.documentElement.dataset.theme ? document.documentElement.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
  const level = { steam: 0, lamp: isDark() ? 1 : 0, plant: 0 };
  const target = { ...level };
  new MutationObserver(() => { target.lamp = isDark() ? 1 : 0; if (!running) { level.lamp = target.lamp; draw(0); } }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const lastDrawn = drawn[drawn.length - 1];
  const ASSEMBLE = lastDrawn.start + lastDrawn.dur;

  /* the monitor screen sits inside the monitor frame */
  const labels = (host.dataset.labels ? (JSON.parse(host.dataset.labels) as string[]) : FALLBACK).filter(Boolean);
  const screen = makeScreen(labels.length ? labels : FALLBACK);
  const screenMat = new MeshBasicMaterial({ map: screen.tex, transparent: true, opacity: 0 });
  const screenMesh = new Mesh(new PlaneGeometry(SCREEN.w, SCREEN.h), screenMat);
  screenMesh.position.set(0, DESK_Y + 2.1, -0.88);
  world.add(screenMesh);

  /* keys light up as the visitor types on the keyboard */
  const KEY_ROWS = ["1234567890-", "qwertyuiop[", "asdfghjkl;'", "zxcvbnm,./ "];
  const keyMeshes = KEY_ROWS.map((row, r) =>
    [...row].map((_, c) => {
      const m = new Mesh(new PlaneGeometry(0.2, 0.2), new MeshBasicMaterial({ color: INK, transparent: true, opacity: 0 }));
      m.rotation.x = -Math.PI / 2;
      m.position.set(-1.5 + c * 0.27, DESK_Y + 0.25, 0.46 + r * 0.25);
      world.add(m);
      return m;
    }),
  );
  const flash = (ch: string) => {
    const k = ch.toLowerCase();
    const r = KEY_ROWS.findIndex((row) => row.includes(k));
    if (r < 0) return;
    const lit = k === " " ? [4, 5, 6, 7].map((c) => keyMeshes[3][c]) : [keyMeshes[r][KEY_ROWS[r].indexOf(k)]];
    for (const m of lit) (m.material as MeshBasicMaterial).opacity = 0.9;
    // when the loop is not running (paused, reduced motion) nothing decays the glow, so clear it here
    if (!running) setTimeout(() => { for (const m of lit) (m.material as MeshBasicMaterial).opacity = 0; draw(0); }, 160);
  };

  /* typing: a hidden text field takes the keys (it also opens the keyboard on phones) */
  const field = document.createElement("input");
  field.className = "sr-only";
  field.maxLength = 24;
  field.autocomplete = "off";
  field.spellcheck = false;
  field.setAttribute("aria-label", "Type on the desk keyboard. Enter starts a brief with your words. Escape stops.");
  host.append(field);
  const refresh = () => { if (!running) draw(0); };
  const startTyping = () => { field.value = ""; field.focus({ preventScroll: true }); screen.setInput(""); refresh(); };
  field.addEventListener("input", () => { screen.setInput(field.value); flash(field.value.slice(-1)); refresh(); });
  field.addEventListener("blur", () => { screen.setInput(null); refresh(); });
  field.addEventListener("keydown", (e) => {
    if (e.key === "Escape") field.blur();
    if (e.key !== "Enter") return;
    const text = field.value.trim();
    field.blur();
    const message = document.querySelector<HTMLTextAreaElement>("#f-message");
    if (message && text && !message.value) message.value = text;
    location.hash = "#brief";
    message?.focus({ preventScroll: true });
  });

  /* clickable parts: real links and buttons laid over the drawing, so touch, keyboard and screen readers work */
  type Spot = { part: string; label: string; href?: string; action?: "type" | "theme" };
  const spots: Spot[] = host.dataset.hotspots ? JSON.parse(host.dataset.hotspots) : [];
  const layer = document.createElement("div");
  layer.className = "scene__spots";
  host.append(layer);
  const bounds = Object.fromEntries(
    parts.map((p) => {
      const mn = [Infinity, Infinity, Infinity];
      const mx = [-Infinity, -Infinity, -Infinity];
      for (let i = 0; i < p.seg.length; i++) { mn[i % 3] = Math.min(mn[i % 3], p.seg[i]); mx[i % 3] = Math.max(mx[i % 3], p.seg[i]); }
      return [p.name, { mn, mx }];
    }),
  );
  const spotEls = spots
    .filter((sp) => named[sp.part])
    .map((sp) => {
      const el = document.createElement(sp.href ? "a" : "button");
      el.className = "scene__spot";
      if (sp.href) (el as HTMLAnchorElement).href = sp.href;
      else (el as HTMLButtonElement).type = "button";
      const label = document.createElement("span");
      label.textContent = sp.label;
      el.append(label);
      const part = named[sp.part];
      const light = (on: boolean) => { part.mat.color.set(on ? 0xffffff : INK); part.mat.opacity = on ? 1 : part.base; refresh(); };
      const held = { v: false };
      /** The reaction of this part: the mug steams, the lamp lights, the plant grows. */
      const react = (on: boolean) => {
        const key = sp.part === "mug" ? "steam" : sp.part === "plant" ? "plant" : sp.part === "lamp" ? "lamp" : null;
        if (!key) return;
        if (on) target[key] = 1;
        else if (!held.v) target[key] = key === "lamp" ? (isDark() ? 1 : 0) : 0;
        refresh();
      };
      const enter = () => { light(true); react(true); };
      const leave = () => { light(false); react(false); };
      el.addEventListener("pointerenter", enter);
      el.addEventListener("pointerleave", leave);
      el.addEventListener("focus", enter);
      el.addEventListener("blur", leave);
      el.addEventListener("click", (e) => {
        held.v = true;
        react(true);
        setTimeout(() => { held.v = false; if (!el.matches(":hover, :focus-visible")) react(false); }, 2500);
        if (sp.action === "type") startTyping();
        if (sp.action === "theme") document.querySelector<HTMLButtonElement>("[data-theme-toggle]")?.click();
        if (sp.href) {
          // let the reaction play before the page scrolls
          e.preventDefault();
          screen.setNote(`Opening ${sp.label.toLowerCase()}`);
          refresh();
          setTimeout(() => { screen.setNote(null); location.hash = sp.href!; refresh(); }, reduced ? 0 : 700);
        }
      });
      layer.append(el);
      return { el, part: sp.part };
    });
  const corner = new Vector3();
  function placeSpots() {
    const w = host.clientWidth;
    const h = host.clientHeight;
    layer.style.visibility = time > ASSEMBLE ? "visible" : "hidden";
    world.updateMatrixWorld();
    for (const { el, part } of spotEls) {
      const { mn, mx } = bounds[part];
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (let i = 0; i < 8; i++) {
        corner.set(i & 1 ? mx[0] : mn[0], i & 2 ? mx[1] : mn[1], i & 4 ? mx[2] : mn[2]).applyMatrix4(world.matrixWorld).project(camera);
        const x = (corner.x * 0.5 + 0.5) * w;
        const y = (-corner.y * 0.5 + 0.5) * h;
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      }
      const bw = Math.max(44, x1 - x0); // 44px minimum tap target
      const bh = Math.max(44, y1 - y0);
      el.style.width = `${bw}px`;
      el.style.height = `${bh}px`;
      el.style.transform = `translate(${(x0 + x1) / 2 - bw / 2}px, ${(y0 + y1) / 2 - bh / 2}px)`;
    }
  }

  /* size: the desk fills the frame, shifted right on wide screens so the headline has room */
  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    const view = aspect < 1 ? 6.4 / aspect : 5.2; // half-height in world units
    camera.left = -view * aspect;
    camera.right = view * aspect;
    camera.top = view;
    camera.bottom = -view;
    camera.updateProjectionMatrix();
    world.position.x = aspect > 1.5 ? 5 : 0;
    if (!running) draw(0);
  };
  new ResizeObserver(resize).observe(host);

  /* pointer parallax, and the scroll-driven zoom */
  let px = 0;
  let heroP = 0;
  addEventListener("pointermove", (e) => { px = (e.clientX / innerWidth - 0.5) * 2; }, { passive: true });

  let time = reduced ? ASSEMBLE : 0;
  let swayX = 0;
  function draw(dt: number) {
    time += dt;
    for (const d of drawn) {
      const p = Math.min(1, Math.max(0, (time - d.start) / d.dur));
      d.obj.geometry.setDrawRange(0, Math.floor((d.total * p) / 2) * 2);
    }
    screenMat.opacity = Math.min(1, Math.max(0, (time - 1.4) / 0.8));
    if (time > ASSEMBLE) screen.step(dt);
    if (!reduced) {
      swayX += (px - swayX) * Math.min(1, dt * 3 || 1);
      world.rotation.y = swayX * 0.12;
      heroP += (Math.min(1, scrollY / innerHeight) - heroP) * Math.min(1, dt * 4 || 1);
      camera.zoom = 1 + 0.18 * heroP; // scroll moment 2
      camera.updateProjectionMatrix();
    }
    for (const key of ["steam", "lamp", "plant"] as const) {
      level[key] = reduced ? target[key] : level[key] + (target[key] - level[key]) * Math.min(1, dt * 4 || 1);
    }
    steam.mat.opacity = level.steam * 0.7;
    if (level.steam > 0.01) { steam.geo.attributes.position.array.set(steamSeg(time)); steam.geo.attributes.position.needsUpdate = true; }
    cone.mat.opacity = level.lamp * 0.8;
    leaves.geo.setDrawRange(0, Math.floor((leaves.total * level.plant) / 2) * 2);
    leaves.mat.opacity = level.plant > 0.01 ? 0.95 : 0;
    for (const row of keyMeshes) for (const m of row) { const mat = m.material as MeshBasicMaterial; if (mat.opacity > 0 && dt) mat.opacity = Math.max(0, mat.opacity - dt * 3); }
    placeSpots();
    renderer.render(scene, camera);
  }

  /* run only when seen, and pause on request */
  let running = false;
  let wanted = !reduced;
  let visible = true;
  let last = 0;
  let raf = 0;
  function loop(t: number) {
    const dt = Math.min(0.05, (t - (last || t)) / 1000);
    last = t;
    draw(dt);
    raf = requestAnimationFrame(loop);
  }
  const pauseBtn = host.querySelector<HTMLButtonElement>("[data-scene-pause]");
  function sync() {
    const go = wanted && visible && !document.hidden;
    if (go && !running) { running = true; last = 0; raf = requestAnimationFrame(loop); }
    if (!go && running) { running = false; cancelAnimationFrame(raf); }
    host.classList.toggle("is-paused", !wanted);
    if (pauseBtn) {
      pauseBtn.setAttribute("aria-label", wanted ? "Pause the scene" : "Play the scene");
      pauseBtn.dataset.state = wanted ? "playing" : "paused";
    }
  }
  pauseBtn?.addEventListener("click", () => { wanted = !wanted; sync(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.05 }).observe(host);
  document.addEventListener("visibilitychange", sync);

  resize();
  draw(0);
  host.classList.add("is-live");
  host.querySelector(".scene__poster")?.remove(); // the live canvas takes its place
  sync();
  return { stop: () => { wanted = false; sync(); } };
}

/* ---------- boot ---------- */

/** True when WebGL would run on the CPU (no graphics chip): the live scene would stall the page there. */
function softwareGL() {
  const gl = document.createElement("canvas").getContext("webgl");
  const info = gl?.getExtension("WEBGL_debug_renderer_info");
  const name = info ? String(gl!.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return /swiftshader|llvmpipe|software/i.test(name);
}

function boot() {
  const host = document.querySelector<HTMLElement>("[data-scene]");
  if (!host) return;
  const phone = matchMedia("(max-width: 639px)").matches;
  const start = host.querySelector<HTMLButtonElement>("[data-scene-start]");
  if ((phone || reduced || softwareGL()) && start) {
    // the poster first; the scene only on a tap
    start.hidden = false;
    start.addEventListener("click", () => { start.hidden = true; mountScene(host); }, { once: true });
    return;
  }
  mountScene(host);
}

const go = () => ("requestIdleCallback" in window ? requestIdleCallback(boot, { timeout: 1200 }) : setTimeout(boot, 300));
if (document.readyState === "complete") go();
else addEventListener("load", go, { once: true });
