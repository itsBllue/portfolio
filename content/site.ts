/**
 * All of the site's copy lives here. Edit this file to change wording,
 * bundles, contact details or CV entries — no component changes needed.
 *
 * Search for "PLACEHOLDER" to find things you still need to fill in.
 */

export type BundleId = "fivem" | "fullstack" | "backend" | "frontend";

export type Bundle = {
  id: BundleId;
  /** Card title on the home page: a verb and an object */
  title: string;
  /** One line under the card title, 25 words at most */
  line: string;
  name: string;
  skills: string[];
};

export const bundles: Bundle[] = [
  {
    id: "fullstack",
    title: "Builds full-stack web apps",
    line: "Customer portals, dashboards and booking systems: the interface, API, database and hosting, from one person.",
    name: "Full-stack web apps",
    skills: ["React", "Next.js", "TypeScript", "Node.js", "GraphQL", "PostgreSQL", "AWS"],
  },
  {
    id: "backend",
    title: "Designs APIs and AWS setups",
    line: "REST and GraphQL APIs, schemas in PostgreSQL, MySQL or MongoDB, and AWS architecture, serverless included.",
    name: "Backend & cloud",
    skills: ["AWS", "Node.js", "Express", "GraphQL", "PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    id: "frontend",
    title: "Builds front ends and 3D scenes",
    line: "Figma designs built pixel-close, plus 3D in Three.js like the workshop above, in typed components your team can maintain.",
    name: "Frontend builds",
    skills: ["TypeScript", "React", "Next.js", "Three.js", "Tailwind CSS", "Figma"],
  },
  {
    id: "fivem",
    title: "Builds game-server scripts and interfaces",
    line: "FiveM scripts and reworks, in-game interfaces in React or SolidJS, and MySQL queries that hold up at peak hours.",
    name: "Game-server development (FiveM)",
    skills: ["FiveM", "React", "SolidJS", "TypeScript", "MySQL"],
  },
];

export const site = {
  name: "Tan Baig",
  shortName: "Tan",
  url: "https://www.tanweerbaig.co.uk",
  title: "Tan Baig: full-stack developer in London",
  description:
    "Full-stack developer in London. Web apps, APIs, AWS and interactive 3D front ends. Send a brief and get a fixed quote within 48 hours.",

  hero: {
    name: "Tan Baig",
    /** Pinned under the first screen. The Keyforge item is added in plan task 3, once its live URL is known. */
    strip: ["200+ concurrent users under load", "AWS Certified Developer", "Fixed quote in 48 hours"],
    /** The hero's second line types each ending in turn (DESIGN.md, Motion). */
    lineStart: "I build things for",
    typed: ["the web.", "gamers.", "apps.", "AI workflows."],
    /** Read by screen readers and shown when motion is reduced. */
    staticLine: "I build things for the web, gamers, apps and AI workflows.",
    intro:
      "I build web apps, APIs and AWS hosting, plus 3D in Three.js when a product needs it. Send a brief and get a fixed quote within 48 hours.",
    /** The live Three.js workshop beside the headline (scene/scene.ts). `labels` cycle on its monitor. */
    scene: {
      label: "A desk drawn as a blueprint: monitor, keyboard, lamp and plant draw themselves in, and the monitor cycles through what Tan builds.",
      labels: ["Web apps", "APIs and databases", "AWS hosting", "3D and interactive"],
      /** Clickable parts of the desk: `href` jumps to a section, `action` runs a behaviour (scene/scene.ts). */
      hotspots: [
        { part: "monitor", label: "What I build", href: "#services" },
        { part: "keyboard", label: "Type something", action: "type" },
        { part: "mug", label: "About me", href: "#about" },
        { part: "lamp", label: "Light or dark", action: "theme" },
        { part: "plant", label: "Selected work", href: "#work" },
      ],
    },
  },

  /** Shown as a small status in the nav and contact section. */
  availability: {
    open: true,
    text: "Taking new projects",
  },

  /** Your promise on reply speed. Shown in the process and contact sections. */
  quoteTurnaround: "within 48 hours",

  proof: {
    /** The statement on the home page. `highlight` is the part set in the accent colour. */
    statement:
      "Systems I've built have run under load with 200+ concurrent users on major game servers, where a slow query is something people notice within seconds.",
    highlight: "200+ concurrent users",
    facts: [
      { label: "AWS Certified Developer – Associate", detail: "Amazon Web Services" },
      { label: "Freelancing since 2021", detail: "Web and game-server clients" },
      { label: "Three databases in production", detail: "PostgreSQL, MySQL, MongoDB" },
    ],
  },

  /** Selected work. Add an object to show another project. An empty `url` shows the card without a link. */
  work: [
    {
      title: "Keyforge, a 3D product configurator",
      meta: "React · three.js · TypeScript",
      year: "2026",
      status: "Live",
      // PLACEHOLDER: Keyforge production URL (Vercel project itsbllues-projects/keyforge)
      url: "",
      image: "/work/keyforge.jpg",
      alt: "A 3D keyboard in the Keyforge configurator, with the option panel and live price beside it",
      body: "A keyboard configurator built entirely from data, with live per-key pricing, typing sounds made in the browser and a colourway taken from a photo. Lighthouse accessibility 100, desktop performance 95, and 93 unit plus 13 browser tests run on every change.",
    },
  ],
  /** The three steps of a project, shown in the "How a project runs" section. */
  process: [
    {
      title: "Send a brief in 2 minutes",
      body: "What you're building, a rough budget and when you need it. No call needed.",
    },
    {
      title: "Get a fixed quote in 48 hours",
      body: "A price, a timeline and exactly what's included, in writing.",
    },
    {
      title: "Builds, code and support",
      body: "Regular builds you can click through, then the code, short docs and an agreed support window.",
    },
  ],

  /** Questions section. Answers start with the answer. */
  faq: [
    { q: "Is the source code part of the delivery?", a: "Yes. At handover you get the full code, short docs on how it works and a support window we agree up front." },
    { q: "How are prices set?", a: "Each project gets a fixed quote after I read your brief. Budgets start under £500 for small jobs." },
    { q: "What size of project do you take?", a: "From a single feature to a full product. You see regular builds you can click through, so a bigger job never goes quiet." },
    { q: "Can you work on an existing codebase?", a: "Yes. I can add to or rework an existing app once I've read the code." },
    { q: "Do you take remote work?", a: "Yes. I'm based in London and work remotely with clients wherever they are." },
    { q: "Can I contact you on Discord?", a: "Yes. Leave your Discord username in the brief and I'll message you there." },
    { q: "Can you fix a FiveM script I already have?", a: "Yes. Reworks of slow or broken scripts are a big part of my game-server work." },
    { q: "Which frameworks do you use for FiveM NUI?", a: "React or SolidJS, in TypeScript. I pick with you, based on what your server already runs." },
  ],

  about: {
    heading: "Tan Baig, developer in London",
    photo: "/tan.jpg",
    photoAlt: "Tan Baig, smiling, in glasses and a dark shirt",
    paragraphs: [
      "I'm Tan, a full-stack developer based in London. I started in technical support, where I saw how software lets people down, and moved into building the interfaces, APIs and databases behind it.",
      "One place I learned to build for scale was FiveM: systems for roleplay servers where hundreds of players hit the same code at once and a slow query shows within seconds. Today I build the whole stack, interface, API, database and cloud, for businesses and game servers alike.",
    ],
  },

  contact: {
    email: "Tanweerkbaig@gmail.com",
    discordHandle: "iamblue_",
    github: "https://github.com/itsBllue",
    linkedin: "https://www.linkedin.com/in/tkb/",
    budgets: ["Under £500", "£500 – £1,500", "£1,500 – £5,000", "£5,000+", "Not sure yet"],
    timelines: ["As soon as possible", "Within a month", "1–3 months", "Flexible"],
  },

  cv: {
    pdf: "https://portfolio-tanweer.s3.eu-west-2.amazonaws.com/CV+-+Tanweer+Baig.pdf",
    experience: [
      {
        role: "Freelance developer",
        org: "Web and game servers, remote",
        period: "2021 – present",
        body: "Built a game-mode framework in TypeScript, React and Node.js for a major FiveM server (200+ concurrent players): daily active users up over 200%, latency down 30%, and the interface moved from vanilla JavaScript to React. Also web projects for private clients.",
      },
      {
        role: "Provisioning Analyst",
        org: "Utility Warehouse, remote",
        period: "Dec 2024 – present",
        body: "Work with Openreach field engineers and third-party providers to diagnose and resolve FTTP and FTTC faults, protecting activation dates and SLAs. Manage broadband provisioning workflows and resolve complex BOM and One Touch Switch order exceptions. Audit recurring installation and routing failures and present data-backed process improvements.",
      },
      {
        role: "Provisioning Advisor",
        org: "Utility Warehouse, remote",
        period: "2024",
        body: "Oversaw high-volume broadband orders and provider migrations, coordinating line activations and engineer schedules to minimise downtime. Cut repeat customer contacts with proactive exception tracking and clear escalation handoffs.",
      },
      {
        role: "Technical Advisor",
        org: "Utility Warehouse, remote",
        period: "2019 – 2024",
        body: "Customer-facing technical support with an average satisfaction score of 90% per call. Prototyped a staff scheduling app (React Native, Python, Express) and a customer outage map (Next.js, Express).",
      },
    ],
    certifications: [
      { role: "AWS Certified Developer – Associate", org: "Amazon Web Services", period: "2023" },
    ],
    education: [
      { role: "BSc Computer Networks", org: "Middlesex University", period: "2014 – 2016" },
    ],
  },
};
