/**
 * The living server city: the hero's Three.js scene.
 *
 * A city block at dusk with around 214 users (cars and people on the pavements), each with a
 * glowing marker. A panel shows the users online, the average query time and events per
 * second; a feed prints server events (order:created, payment:captured ...). Drag to orbit, click a
 * user to follow them, toggle peak hour to roughly double the load.
 *
 * Mounted on [data-city] (see lib/page.ts). Bundled by esbuild into public/city/city.js
 * (npm run build:city). Phones and reduced motion get the poster first and a button to start.
 */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

/* ---------- the layout of the city ---------- */

const N = 6; // blocks per side
const BLOCK = 10;
const ROAD = 4;
const P = BLOCK + ROAD;
const SPAN = N * P;
const HALF = SPAN / 2;
const LANE = 0.95;
/** road centre lines, k = 0..N */
const roads = Array.from({ length: N + 1 }, (_, k) => -HALF + k * P);

const CALM = { cars: 70, walkers: 144 }; // 214 players
const PEAK = { cars: 150, walkers: 262 }; // 412 players
const MAX = PEAK;

const COLORS = {
  ground: 0x0a0c1c,
  road: 0x161936,
  pavement: 0x232857,
  building: 0x2b3275,
  accent: 0x8c98ff,
  fog: 0x0e1024,
};
const CAR_PAINT = [0xe4e6f5, 0xc5cae4, 0x8c98ff, 0x2433c4, 0xa3a8c8, 0x3c4163, 0x161936, 0xd2d6ec];
const EVENTS = ["order:created", "payment:captured", "session:start", "cart:add", "invoice:paid", "booking:confirmed", "search:query", "profile:update"];
const NAMES = ["Rider", "Kade", "Mila", "Jonah", "Priyesh", "Sol", "Ava", "Remi", "Tobi", "Nia", "Ezra", "Lena", "Omar", "Iris", "Theo", "Zara"];

/** a seeded random, so the city is the same on every load */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- players ---------- */

type Car = { axis: 0 | 1; road: number; dir: 1 | -1; t: number; speed: number; id: number; event: string };
type Walker = { bi: number; bj: number; s: number; speed: number; id: number; event: string };

function newCar(r: () => number, id: number): Car {
  return {
    axis: r() < 0.5 ? 0 : 1,
    road: Math.floor(r() * (N + 1)),
    dir: r() < 0.5 ? 1 : -1,
    t: -HALF + r() * SPAN,
    speed: 4 + r() * 4,
    id,
    event: EVENTS[Math.floor(r() * EVENTS.length)],
  };
}
function newWalker(r: () => number, id: number): Walker {
  return { bi: Math.floor(r() * N), bj: Math.floor(r() * N), s: r(), speed: 0.006 + r() * 0.01, id, event: EVENTS[Math.floor(r() * EVENTS.length)] };
}

/** a car's position and heading */
function carPose(c: Car, out: THREE.Vector3) {
  const lane = roads[c.road] + (c.dir > 0 ? LANE : -LANE) * (c.axis === 0 ? 1 : -1);
  if (c.axis === 0) out.set(c.t, 0, lane);
  else out.set(lane, 0, c.t);
  return c.axis === 0 ? (c.dir > 0 ? 0 : Math.PI) : c.dir > 0 ? -Math.PI / 2 : Math.PI / 2;
}

/** a walker's position on the pavement round its block */
function walkerPose(w: Walker, out: THREE.Vector3) {
  const x0 = roads[w.bi] + ROAD / 2 + 0.45;
  const z0 = roads[w.bj] + ROAD / 2 + 0.45;
  const L = BLOCK - 0.9;
  const d = (((w.s % 1) + 1) % 1) * 4 * L;
  if (d < L) out.set(x0 + d, 0, z0);
  else if (d < 2 * L) out.set(x0 + L, 0, z0 + d - L);
  else if (d < 3 * L) out.set(x0 + L - (d - 2 * L), 0, z0 + L);
  else out.set(x0, 0, z0 + L - (d - 3 * L));
}

function stepCar(c: Car, dt: number, r: () => number) {
  const before = c.t;
  c.t += c.dir * c.speed * dt;
  // an intersection crossed: maybe turn onto it
  for (let j = 0; j <= N; j++) {
    const x = roads[j];
    if ((before - x) * (c.t - x) <= 0 && before !== x) {
      const edge = c.t < -HALF || c.t > HALF;
      if (edge || r() < 0.28) {
        const from = c.road;
        c.axis = c.axis === 0 ? 1 : 0;
        c.road = j;
        c.t = roads[from];
        c.dir = from === 0 ? 1 : from === N ? -1 : r() < 0.5 ? 1 : -1;
      }
      break;
    }
  }
  if (c.t < -HALF) { c.t = -HALF; c.dir = 1; }
  if (c.t > HALF) { c.t = HALF; c.dir = -1; }
}

/* ---------- the buildings' windows, drawn in the shader ---------- */

function windowMaterial(uniforms: { uPeak: { value: number } }) {
  const m = new THREE.MeshStandardMaterial({ color: COLORS.building, roughness: 0.85, metalness: 0.1, emissive: 0xffffff });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uPeak = uniforms.uPeak;
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nattribute float aSeed;\nvarying vec3 vWP;\nvarying vec3 vWN;\nvarying float vSeed;")
      .replace(
        "#include <worldpos_vertex>",
        `#include <worldpos_vertex>
        vec4 cityP = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          cityP = instanceMatrix * cityP;
        #endif
        vWP = (modelMatrix * cityP).xyz;
        vWN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal);
        vSeed = aSeed;`,
      );
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uPeak;\nvarying vec3 vWP;\nvarying vec3 vWN;\nvarying float vSeed;\nfloat cityHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }")
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        {
          float roof = step(0.5, abs(vWN.y));
          vec2 f = abs(vWN.x) > 0.5 ? vec2(vWP.z, vWP.y) : vec2(vWP.x, vWP.y);
          vec2 cell = f / vec2(1.0, 1.25);
          vec2 id = floor(cell);
          vec2 g = fract(cell);
          float win = step(0.22, g.x) * step(g.x, 0.78) * step(0.28, g.y) * step(g.y, 0.78);
          float side = vWN.x + vWN.z * 3.0;
          float h = cityHash(id + vec2(vSeed * 17.3 + side * 5.1, vSeed));
          float lit = step(0.66 - uPeak * 0.18, h);
          vec3 warm = vec3(0.89, 0.90, 0.96);
          vec3 cool = vec3(0.55, 0.60, 1.0);
          vec3 c = mix(warm, cool, step(0.82, cityHash(id + 3.7 + vSeed)));
          float aboveStreet = step(0.9, vWP.y);
          totalEmissiveRadiance = win * lit * aboveStreet * (1.0 - roof) * c * (0.7 + 0.5 * h);
        }`,
      );
  };
  return m;
}

/* ---------- the scene ---------- */

export function mountCity(host: HTMLElement) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.createElement("canvas");
  canvas.className = "city__canvas";
  canvas.setAttribute("aria-hidden", "true");
  host.prepend(canvas);

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  } catch {
    canvas.remove();
    return null; // the poster stays
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(COLORS.fog);
  scene.fog = new THREE.FogExp2(COLORS.fog, 0.0085);

  const camera = new THREE.PerspectiveCamera(34, 1, 1, 400);
  camera.position.set(54, 36, 54);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.minPolarAngle = 0.55;
  controls.maxPolarAngle = 1.18;
  controls.autoRotate = !reduced;
  controls.autoRotateSpeed = 0.45;
  controls.target.set(0, 5, 0);
  const BASE_DIST = camera.position.distanceTo(controls.target);
  let heroP = 0;

  // light: a cool dusk sky and a low moon
  scene.add(new THREE.HemisphereLight(0x9aa4e8, 0x0a0c1c, 1.5));
  const moon = new THREE.DirectionalLight(0xd2d6ec, 2.2);
  moon.position.set(-40, 70, 30);
  moon.castShadow = true;
  moon.shadow.mapSize.set(1024, 1024);
  Object.assign(moon.shadow.camera, { left: -55, right: 55, top: 55, bottom: -55, near: 10, far: 180 });
  moon.shadow.bias = -0.0008;
  scene.add(moon);

  const r = rng(214);
  const uniforms = { uPeak: { value: 0 } };

  // ground, roads and pavements
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(SPAN * 4, SPAN * 4), new THREE.MeshStandardMaterial({ color: COLORS.ground, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const roadMat = new THREE.MeshStandardMaterial({ color: COLORS.road, roughness: 0.95 });
  const roadGeo = new THREE.PlaneGeometry(SPAN + ROAD, ROAD);
  const roadMesh = new THREE.InstancedMesh(roadGeo, roadMat, (N + 1) * 2);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const v = new THREE.Vector3();
  const s = new THREE.Vector3(1, 1, 1);
  const flat = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
  const flatTurn = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, Math.PI / 2));
  roads.forEach((x, k) => {
    roadMesh.setMatrixAt(k * 2, m4.compose(v.set(0, 0.02, x), flat, s));
    roadMesh.setMatrixAt(k * 2 + 1, m4.compose(v.set(x, 0.021, 0), flatTurn, s));
  });
  roadMesh.receiveShadow = true;
  scene.add(roadMesh);

  // lane dashes, faint, so the roads read as roads
  const dashGeo = new THREE.PlaneGeometry(1.1, 0.12);
  const dashes = new THREE.InstancedMesh(dashGeo, new THREE.MeshBasicMaterial({ color: 0x2b3275 }), (N + 1) * 2 * 40);
  let di = 0;
  roads.forEach((x) => {
    for (let t = -HALF; t <= HALF; t += 2.6) {
      if (roads.some((y) => Math.abs(y - t) < ROAD / 2 + 0.6)) continue;
      dashes.setMatrixAt(di++, m4.compose(v.set(t, 0.03, x), flat, s));
      dashes.setMatrixAt(di++, m4.compose(v.set(x, 0.03, t), flatTurn, s));
    }
  });
  dashes.count = di;
  scene.add(dashes);

  const blockGeo = new THREE.BoxGeometry(1, 1, 1);
  const pavements = new THREE.InstancedMesh(blockGeo, new THREE.MeshStandardMaterial({ color: COLORS.pavement, roughness: 0.9 }), N * N);
  // buildings: unit boxes scaled per lot; windows come from the shader
  const lots: { x: number; z: number; w: number; d: number; h: number }[] = [];
  const parks: { x: number; z: number }[] = [];
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++) {
      const bx = roads[i] + P / 2;
      const bz = roads[j] + P / 2;
      pavements.setMatrixAt(i * N + j, m4.compose(v.set(bx, 0.12, bz), q.identity(), new THREE.Vector3(BLOCK, 0.24, BLOCK)));
      const centre = 1 - Math.hypot(bx, bz) / (HALF * 1.2);
      if (r() < 0.08) { parks.push({ x: bx, z: bz }); continue; }
      const split = r() < 0.5 ? 2 : 3;
      const cell = (BLOCK - 1.6) / split;
      for (let a = 0; a < split; a++)
        for (let b = 0; b < split; b++) {
          if (r() < 0.1) continue;
          const tall = r() < 0.09 * Math.max(centre, 0.2) * 3;
          const h = tall ? 14 + r() * 16 * Math.max(centre, 0.4) : 2.5 + r() * 7 * Math.max(centre, 0.35);
          lots.push({ x: bx - BLOCK / 2 + 0.8 + cell * (a + 0.5), z: bz - BLOCK / 2 + 0.8 + cell * (b + 0.5), w: cell - 0.5 - r() * 0.6, d: cell - 0.5 - r() * 0.6, h });
        }
    }
  pavements.receiveShadow = true;
  scene.add(pavements);

  const buildings = new THREE.InstancedMesh(blockGeo, windowMaterial(uniforms), lots.length);
  const seeds = new Float32Array(lots.length);
  lots.forEach((l, i) => {
    buildings.setMatrixAt(i, m4.compose(v.set(l.x, 0.24 + l.h / 2, l.z), q.identity(), new THREE.Vector3(l.w, l.h, l.d)));
    seeds[i] = r() * 100;
  });
  buildings.geometry = blockGeo.clone();
  buildings.geometry.setAttribute("aSeed", new THREE.InstancedBufferAttribute(seeds, 1));
  buildings.castShadow = true;
  buildings.receiveShadow = true;
  scene.add(buildings);

  // red warning lights on the tallest towers, blinking slowly
  const towers = lots.filter((l) => l.h > 18);
  const beacons = new THREE.InstancedMesh(new THREE.SphereGeometry(0.22, 8, 8), new THREE.MeshBasicMaterial({ color: COLORS.accent }), Math.max(1, towers.length));
  towers.forEach((l, i) => beacons.setMatrixAt(i, m4.compose(v.set(l.x, 0.24 + l.h + 0.3, l.z), q.identity(), s)));
  beacons.count = towers.length;
  scene.add(beacons);

  // parks: dark grass and round trees
  const grass = new THREE.InstancedMesh(blockGeo, new THREE.MeshStandardMaterial({ color: 0x161d4a, roughness: 1 }), Math.max(1, parks.length));
  const treeCount = parks.length * 9;
  const trees = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.9, 0), new THREE.MeshStandardMaterial({ color: 0x2433c4, roughness: 1, flatShading: true }), Math.max(1, treeCount));
  parks.forEach((p, i) => {
    grass.setMatrixAt(i, m4.compose(v.set(p.x, 0.26, p.z), q.identity(), new THREE.Vector3(BLOCK - 1.2, 0.06, BLOCK - 1.2)));
    for (let t = 0; t < 9; t++) {
      const sc = 0.8 + r() * 0.7;
      trees.setMatrixAt(i * 9 + t, m4.compose(v.set(p.x - 3 + (t % 3) * 3 + r() - 0.5, 1.1 * sc, p.z - 3 + Math.floor(t / 3) * 3 + r() - 0.5), q.identity(), new THREE.Vector3(sc, sc * 1.3, sc)));
    }
  });
  grass.count = parks.length;
  trees.count = treeCount;
  trees.castShadow = true;
  scene.add(grass, trees);

  // street lamps at the crossings
  const lamps = new THREE.InstancedMesh(new THREE.SphereGeometry(0.18, 8, 8), new THREE.MeshBasicMaterial({ color: 0xe4e6f5 }), (N + 1) * (N + 1) * 4);
  let li = 0;
  roads.forEach((x) => roads.forEach((z) => {
    for (const [ox, oz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) lamps.setMatrixAt(li++, m4.compose(v.set(x + ox * (ROAD / 2 + 0.3), 2.2, z + oz * (ROAD / 2 + 0.3)), q.identity(), s));
  }));
  scene.add(lamps);

  /* players */
  const carBody = new THREE.InstancedMesh(new THREE.BoxGeometry(1.7, 0.55, 0.85), new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.5 }), MAX.cars);
  const carTop = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.4, 0.75), new THREE.MeshStandardMaterial({ color: 0x0a0c1c, roughness: 0.2, metalness: 0.6 }), MAX.cars);
  const heads = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 0.14, 0.7), new THREE.MeshBasicMaterial({ color: 0xe4e6f5 }), MAX.cars);
  const tails = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 0.12, 0.7), new THREE.MeshBasicMaterial({ color: 0x5b66e8 }), MAX.cars);
  const paint = new THREE.Color();
  for (let i = 0; i < MAX.cars; i++) carBody.setColorAt(i, paint.setHex(CAR_PAINT[i % CAR_PAINT.length]));
  carBody.castShadow = true;
  const people = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.13, 0.32, 2, 6), new THREE.MeshStandardMaterial({ color: 0xc5cae4, roughness: 0.8 }), MAX.walkers);
  const markers = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.55, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(COLORS.accent).multiplyScalar(1.35) }), MAX.cars + MAX.walkers);
  for (const m of [carBody, carTop, heads, tails, people, markers]) {
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.frustumCulled = false;
    scene.add(m);
  }

  const cars: Car[] = Array.from({ length: MAX.cars }, (_, i) => newCar(r, 100 + i));
  const walkers: Walker[] = Array.from({ length: MAX.walkers }, (_, i) => newWalker(r, 300 + i));
  const names = new Map<number, string>();
  const nameOf = (id: number) => {
    if (!names.has(id)) names.set(id, `${NAMES[id % NAMES.length]}_${(id * 37) % 90 + 10}`);
    return names.get(id)!;
  };

  // the selection ring
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.06, 8, 40), new THREE.MeshBasicMaterial({ color: COLORS.accent }));
  ring.rotation.x = -Math.PI / 2;
  ring.visible = false;
  scene.add(ring);


  /* the panel, the feed and the label */
  const $ = <T extends Element>(sel: string) => host.querySelector<T>(sel);
  const elPlayers = $<HTMLElement>("[data-city-players]");
  const elQuery = $<HTMLElement>("[data-city-query]");
  const elEps = $<HTMLElement>("[data-city-eps]");
  const feed = $<HTMLOListElement>("[data-city-feed]");
  const tag = $<HTMLElement>("[data-city-tag]");
  const peakBtn = $<HTMLButtonElement>("[data-city-peak]");
  const pauseBtn = $<HTMLButtonElement>("[data-city-pause]");

  let peak = false;
  let active = { ...CALM };
  let peakMix = 0;
  peakBtn?.addEventListener("click", () => {
    peak = !peak;
    active = peak ? { ...PEAK } : { ...CALM };
    peakBtn.setAttribute("aria-pressed", String(peak));
    host.classList.toggle("is-peak", peak);
    updatePanel(true);
  });

  let query = 2.9;
  function updatePanel(now = false) {
    const players = active.cars + active.walkers;
    const target = peak ? 3.4 : 2.8;
    query += (target - query) * (now ? 0.5 : 0.25) + (Math.random() - 0.5) * 0.3;
    if (elPlayers) elPlayers.textContent = String(players);
    if (elQuery) elQuery.textContent = `${query.toFixed(1)} ms`;
    if (elEps) elEps.textContent = String(Math.round(players * (0.17 + Math.random() * 0.03)));
  }

  function pushEvent() {
    if (!feed) return;
    const useCar = Math.random() < active.cars / (active.cars + active.walkers);
    const p = useCar ? cars[Math.floor(Math.random() * active.cars)] : walkers[Math.floor(Math.random() * active.walkers)];
    p.event = EVENTS[Math.floor(Math.random() * EVENTS.length)];
    const ms = (query - 0.8 + Math.random() * 1.6).toFixed(1);
    const li = document.createElement("li");
    li.innerHTML = `<span>${p.event}</span><span>${p.id}</span><b>${ms} ms</b>`;
    feed.prepend(li);
    while (feed.children.length > 5) feed.lastElementChild!.remove();
  }

  /* picking: click a marker to follow that player */
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  type Pick = { kind: "car" | "walker"; index: number } | null;
  let selected: Pick = null;
  const pickAt = (e: PointerEvent): Pick => {
    const b = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    // a generous hit area: the nearest marker within a few pixels of the ray
    let best: Pick = null;
    let bestD = 1.6;
    const tmp = new THREE.Vector3();
    const test = (kind: "car" | "walker", index: number, pos: THREE.Vector3) => {
      const d = ray.ray.distanceToPoint(pos);
      if (d < bestD) { bestD = d; best = { kind, index }; }
    };
    for (let i = 0; i < active.cars; i++) { carPose(cars[i], tmp); tmp.y = 2.6; test("car", i, tmp.clone()); }
    for (let i = 0; i < active.walkers; i++) { walkerPose(walkers[i], tmp); tmp.y = 1.9; test("walker", i, tmp.clone()); }
    return best;
  };
  let down: { x: number; y: number } | null = null;
  canvas.addEventListener("pointerdown", (e) => { down = { x: e.clientX, y: e.clientY }; });
  canvas.addEventListener("pointerup", (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return;
    selected = pickAt(e);
    host.classList.toggle("is-following", !!selected);
    if (!selected) release();
    else draw();
  });
  let hoverT = 0;
  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || performance.now() - hoverT < 60) return;
    hoverT = performance.now();
    canvas.style.cursor = pickAt(e) ? "pointer" : "grab";
  });
  function release() {
    selected = null;
    ring.visible = false;
    if (tag) tag.hidden = true;
    host.classList.remove("is-following");
  }
  host.addEventListener("keydown", (e) => { if (e.key === "Escape" && selected) release(); });

  /* size */
  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the whole city in view on narrow frames
    camera.fov = w / h < 0.9 ? 46 : w / h < 1.2 ? 40 : 34;
    camera.updateProjectionMatrix();
    if (!running) draw();
  };
  new ResizeObserver(resize).observe(host);

  /* one frame */
  const pos = new THREE.Vector3();
  const yaw = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  let clock = 0;
  function place(dt: number) {
    const moving = dt > 0;
    for (let i = 0; i < active.cars; i++) {
      const c = cars[i];
      if (moving) stepCar(c, dt, r);
      const a = carPose(c, pos);
      yaw.setFromAxisAngle(up, a);
      carBody.setMatrixAt(i, m4.compose(v.copy(pos).setY(0.5), yaw, s));
      carTop.setMatrixAt(i, m4.compose(v.set(-0.15, 0.45, 0).applyQuaternion(yaw).add(pos).setY(0.95), yaw, s));
      heads.setMatrixAt(i, m4.compose(v.set(0.86, 0, 0).applyQuaternion(yaw).add(pos).setY(0.52), yaw, s));
      tails.setMatrixAt(i, m4.compose(v.set(-0.86, 0, 0).applyQuaternion(yaw).add(pos).setY(0.52), yaw, s));
      markers.setMatrixAt(i, m4.compose(v.copy(pos).setY(2.6 + Math.sin(clock * 2 + i) * 0.15), yaw, s));
    }
    for (let i = 0; i < active.walkers; i++) {
      const w = walkers[i];
      if (moving) w.s += w.speed * dt;
      walkerPose(w, pos);
      people.setMatrixAt(i, m4.compose(v.copy(pos).setY(0.5), q.identity(), s));
      markers.setMatrixAt(MAX.cars + i, m4.compose(v.copy(pos).setY(1.9 + Math.sin(clock * 2 + i) * 0.12), q.identity(), new THREE.Vector3(0.75, 0.75, 0.75)));
    }
    // hide the marker slots of inactive players
    const zero = m4.makeScale(0, 0, 0);
    for (let i = active.cars; i < MAX.cars; i++) for (const m of [carBody, carTop, heads, tails, markers]) m.setMatrixAt(i, zero);
    for (let i = active.walkers; i < MAX.walkers; i++) { people.setMatrixAt(i, zero); markers.setMatrixAt(MAX.cars + i, zero); }
    for (const m of [carBody, carTop, heads, tails, people, markers]) m.instanceMatrix.needsUpdate = true;

    // the blinking tower lights: a slow 2.4 s cycle
    { const k = 0.35 + 0.65 * Math.max(0, Math.sin(clock * 2.6)); (beacons.material as THREE.MeshBasicMaterial).color.setRGB(0.55 * k, 0.6 * k, 1.0 * k); }

    // follow the selected player
    if (selected) {
      const sel = selected as { kind: "car" | "walker"; index: number };
      if (sel.kind === "car" && sel.index >= active.cars) { release(); return; }
      if (sel.kind === "walker" && sel.index >= active.walkers) { release(); return; }
      const p = sel.kind === "car" ? cars[sel.index] : walkers[sel.index];
      if (sel.kind === "car") carPose(p as Car, pos);
      else walkerPose(p as Walker, pos);
      ring.position.set(pos.x, 0.32, pos.z);
      ring.visible = true;
      controls.target.lerp(v.set(pos.x, 1, pos.z), 0.08);
      if (tag) {
        const sp = v.set(pos.x, sel.kind === "car" ? 3.4 : 2.7, pos.z).project(camera);
        tag.hidden = false;
        tag.style.transform = `translate(${((sp.x + 1) / 2) * host.clientWidth}px, ${((1 - sp.y) / 2) * host.clientHeight}px)`;
        const text = `${nameOf(p.id)} · ID ${p.id} · ${sel.kind === "car" ? "on mobile" : "on desktop"} · ${p.event}`;
        if (tag.dataset.text !== text) { tag.dataset.text = text; tag.textContent = text; }
      }
    } else {
      controls.target.lerp(v.set(0, 5, 0), 0.04);
    }
  }

  function draw(dt = 0) {
    clock += dt;
    peakMix += ((peak ? 1 : 0) - peakMix) * Math.min(1, dt * 2 || 1);
    uniforms.uPeak.value = peakMix;
    place(dt);
    // scroll moment 2: the camera eases in as the hero scrolls away
    if (!reduced) {
      heroP += (Math.min(1, scrollY / innerHeight) - heroP) * Math.min(1, dt * 4 || 1);
      controls.minDistance = controls.maxDistance = BASE_DIST * (1 - 0.22 * heroP);
    }
    controls.update(dt || undefined);
    renderer.render(scene, camera);
  }

  /* run only when seen, and pause on request */
  let running = false;
  let wanted = !reduced;
  let visible = true;
  let last = 0;
  let panelT = 0;
  let feedT = 0;
  let raf = 0;
  function loop(t: number) {
    const dt = Math.min(0.05, (t - (last || t)) / 1000);
    last = t;
    panelT += dt;
    feedT += dt;
    if (panelT > 0.8) { panelT = 0; updatePanel(); }
    if (feedT > 0.7) { feedT = 0; pushEvent(); }
    draw(dt);
    raf = requestAnimationFrame(loop);
  }
  function sync() {
    const go = wanted && visible && !document.hidden;
    if (go && !running) { running = true; last = 0; raf = requestAnimationFrame(loop); }
    if (!go && running) { running = false; cancelAnimationFrame(raf); }
    host.classList.toggle("is-paused", !wanted);
    if (pauseBtn) {
      pauseBtn.setAttribute("aria-label", wanted ? "Pause the city" : "Play the city");
      pauseBtn.dataset.state = wanted ? "playing" : "paused";
    }
  }
  pauseBtn?.addEventListener("click", () => { wanted = !wanted; sync(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.05 }).observe(host);
  document.addEventListener("visibilitychange", sync);
  // OrbitControls: stop the slow turn while someone drags, pick it up again after a pause
  let idle = 0;
  controls.addEventListener("start", () => { controls.autoRotate = false; clearTimeout(idle); });
  controls.addEventListener("end", () => { idle = window.setTimeout(() => { controls.autoRotate = !reduced; }, 5000); });
  // a still frame draws even when paused or after a drag
  controls.addEventListener("change", () => { if (!running) renderer.render(scene, camera); });

  resize();
  updatePanel(true);
  for (let i = 0; i < 4; i++) pushEvent();
  draw(0);
  host.classList.add("is-live");
  host.querySelector(".city__poster")?.remove(); // the live canvas takes its place
  sync();
  return { stop: () => { wanted = false; sync(); } };
}

/* ---------- boot ---------- */

/** True when WebGL would run on the CPU (no graphics chip): the live city would stall the page there. */
function softwareGL() {
  const gl = document.createElement("canvas").getContext("webgl");
  const info = gl?.getExtension("WEBGL_debug_renderer_info");
  const name = info ? String(gl!.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return /swiftshader|llvmpipe|software/i.test(name);
}

function boot() {
  const host = document.querySelector<HTMLElement>("[data-city]");
  if (!host) return;
  const phone = matchMedia("(max-width: 639px)").matches;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = host.querySelector<HTMLButtonElement>("[data-city-start]");
  if ((phone || reduced || softwareGL()) && start) {
    // the poster first; the scene only on a tap
    start.hidden = false;
    start.addEventListener("click", () => { start.hidden = true; mountCity(host); }, { once: true });
    return;
  }
  mountCity(host);
}

const go = () => ("requestIdleCallback" in window ? requestIdleCallback(boot, { timeout: 1200 }) : setTimeout(boot, 300));
if (document.readyState === "complete") go();
else addEventListener("load", go, { once: true });
