/**
 * All of the site's copy lives here. Edit this file to change wording,
 * bundles, demos, contact details or CV entries — no component changes needed.
 *
 * Search for "PLACEHOLDER" to find things you still need to fill in.
 */

export type LayerId = "interface" | "api" | "data" | "cloud";

export const layers: { id: LayerId; name: string; blurb: string }[] = [
  { id: "interface", name: "Interface", blurb: "What people see and touch" },
  { id: "api", name: "API & logic", blurb: "The rules that make it work" },
  { id: "data", name: "Data", blurb: "Where everything is stored" },
  { id: "cloud", name: "Cloud", blurb: "Where it runs and scales" },
];

export type BundleId = "fivem" | "fullstack" | "backend" | "frontend";

export type Bundle = {
  id: BundleId;
  /** Card title on the home page: a verb and an object */
  title: string;
  /** One line under the card title, 25 words at most */
  line: string;
  /** Short label used in the hero picker */
  pick: string;
  name: string;
  /** Hero button text */
  cta: string;
  summary: string;
  includes: string[];
  skills: string[];
  layers: LayerId[];
};

export const bundles: Bundle[] = [
  {
    id: "fivem",
    title: "Writes FiveM scripts and NUI",
    line: "New scripts or reworks, in-game interfaces in React or SolidJS, and MySQL queries that hold up at peak hours.",
    pick: "A FiveM server",
    name: "FiveM development",
    cta: "Get a FiveM quote",
    summary:
      "Custom scripts and in-game interfaces for roleplay servers, from the server logic down to the UI your players use every session.",
    includes: [
      "New scripts, or reworks of ones that are slowing you down",
      "In-game interfaces (NUI) built in React or SolidJS",
      "Database design and queries that hold up at peak hours",
    ],
    skills: ["FiveM", "React", "SolidJS", "TypeScript", "MySQL"],
    layers: ["interface", "api", "data"],
  },
  {
    id: "fullstack",
    title: "Builds full-stack web apps",
    line: "Customer portals, dashboards and booking systems: the interface, API, database and hosting, from one person.",
    pick: "A web app",
    name: "Full-stack web apps",
    cta: "Get a web app quote",
    summary:
      "A complete product, built end to end: the interface, the API behind it, the database and the hosting.",
    includes: [
      "Customer portals, dashboards and booking systems",
      "One person accountable for the whole build",
      "Deployed and ready for real users",
    ],
    skills: ["React", "Next.js", "TypeScript", "Node.js", "GraphQL", "PostgreSQL", "AWS"],
    layers: ["interface", "api", "data", "cloud"],
  },
  {
    id: "backend",
    title: "Designs APIs and AWS setups",
    line: "REST and GraphQL APIs, schemas in PostgreSQL, MySQL or MongoDB, and AWS architecture, serverless included.",
    pick: "A backend or API",
    name: "Backend & cloud",
    cta: "Get a backend quote",
    summary:
      "APIs, databases and AWS infrastructure for products that already have a front end, or need a solid foundation before they get one.",
    includes: [
      "REST and GraphQL APIs",
      "Schema design in PostgreSQL, MySQL or MongoDB",
      "AWS architecture, including serverless",
    ],
    skills: ["AWS", "Node.js", "Express", "GraphQL", "PostgreSQL", "MySQL", "MongoDB"],
    layers: ["api", "data", "cloud"],
  },
  {
    id: "frontend",
    title: "Builds front ends and 3D scenes",
    line: "Figma designs built pixel-close, plus 3D in Three.js like the city above, in typed components your team can maintain.",
    pick: "A front end",
    name: "Frontend builds",
    cta: "Get a frontend quote",
    summary:
      "You have the design or the backend; I turn it into a fast, accessible interface that works on every screen.",
    includes: [
      "Figma designs built pixel-close",
      "Responsive, accessible, quick to load",
      "Typed components your team can maintain",
    ],
    skills: ["TypeScript", "React", "Next.js", "Three.js", "Tailwind CSS", "Figma"],
    layers: ["interface"],
  },
];

export const site = {
  name: "Tan Baig",
  shortName: "Tan",
  url: "https://www.tanweerbaig.co.uk",
  title: "Tan Baig: FiveM and web app developer in London",
  description:
    "Full-stack developer in London. FiveM scripts and interfaces, web apps, APIs and AWS. Send a brief and get a quote within 48 hours.",

  hero: {
    kicker: "Taking new projects",
    headline: "FiveM and web app developer in London",
    intro:
      "I'm Tan. I build FiveM scripts and in-game interfaces, web apps, 3D in Three.js, APIs and AWS hosting. Send a brief and get a fixed quote within 48 hours.",
    /** The live Three.js city beside the headline (city/city.ts). */
    city: { label: "214 players drive and walk round a city block; the panel shows the player count and query times, and peak hour doubles the load." },
  },

  /** Shown as a small status in the nav and contact section. */
  availability: {
    open: true,
    text: "Taking new projects",
  },

  /** Your promise on reply speed. Shown in the process and contact sections. */
  quoteTurnaround: "within 48 hours",

  proof: {
    statement:
      "Systems I've built have run on major FiveM servers with 200+ concurrent players.",
    facts: [
      { label: "AWS Certified Developer – Associate", detail: "Amazon Web Services" },
      { label: "Freelancing since 2021", detail: "Paid FiveM work" },
      { label: "Three databases in production", detail: "PostgreSQL, MySQL, MongoDB" },
    ],
  },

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
    { q: "Can you fix a FiveM script I already have?", a: "Yes. Reworks of slow or broken scripts are a big part of my FiveM work." },
    { q: "Which frameworks do you use for FiveM NUI?", a: "React or SolidJS, in TypeScript. I pick with you, based on what your server already runs." },
    { q: "Is the source code part of the delivery?", a: "Yes. At handover you get the full code, short docs on how it works and a support window we agree up front." },
    { q: "How are prices set?", a: "Each project gets a fixed quote after I read your brief. Budgets start under £500 for small jobs." },
    { q: "Do you take remote FiveM work?", a: "Yes. I'm based in London and work remotely with servers and clients wherever they are." },
    { q: "Can I contact you on Discord?", a: "Yes. Leave your Discord username in the brief and I'll message you there." },
  ],

  /** Demo slots for the Lab section. PLACEHOLDER — swap in real demos as you build them. */
  demos: [
    {
      title: "Demo coming soon",
      body: "An interactive FiveM interface you can use right here in the browser.",
      layers: ["interface", "api"] as LayerId[],
      href: null as string | null,
    },
    {
      title: "Demo coming soon",
      body: "A live server dashboard with real-time player data.",
      layers: ["interface", "api", "data"] as LayerId[],
      href: null as string | null,
    },
    {
      title: "Demo coming soon",
      body: "A full-stack web app for a small business, running on AWS.",
      layers: ["interface", "api", "data", "cloud"] as LayerId[],
      href: null as string | null,
    },
  ],

  about: {
    heading: "Tan Baig, developer in London",
    // PLACEHOLDER — drop your photo in /public/tan.jpg (square, at least 800×800) and keep this path,
    // or point it at your CDN image.
    photo: "/tan-placeholder.svg",
    photoAlt: "Tan Baig",
    paragraphs: [
      "I'm Tan, a full-stack developer based in London. My foundation is FiveM: building systems for roleplay servers where hundreds of players hit the same code at once, and where a slow query is something people notice within seconds.",
      "That taught me to care about the parts nobody sees as much as the parts they do. Today I build the whole stack, interface, API, database and cloud, for game servers and businesses alike.",
    ],
  },

  contact: {
    email: "Tanweerkbaig@gmail.com",
    // PLACEHOLDER — your Discord username and an invite or profile link
    discordHandle: "your-discord",
    discordUrl: "https://discord.com/users/YOUR_DISCORD_USER_ID",
    github: "https://github.com/itsBllue",
    linkedin: "https://www.linkedin.com/in/tkb/",
    budgets: ["Under £500", "£500 – £1,500", "£1,500 – £5,000", "£5,000+", "Not sure yet"],
    timelines: ["As soon as possible", "Within a month", "1–3 months", "Flexible"],
  },

  cv: {
    pdf: "https://portfolio-tanweer.s3.eu-west-2.amazonaws.com/CV+-+Tanweer+Baig.pdf",
    // PLACEHOLDER — check titles and dates
    experience: [
      {
        role: "Freelance developer",
        org: "FiveM & web, remote",
        period: "2021 – present",
        body: "Scripts, interfaces and backend systems for major FiveM servers with 200+ concurrent players, plus web projects for private clients.",
      },
      {
        role: "Provisioning Advisor",
        org: "Utility Warehouse, London",
        period: "PLACEHOLDER – present",
        body: "Provisioning for broadband and telecoms customers.",
      },
      {
        role: "Technical Support",
        org: "Utility Warehouse, London",
        period: "2019 – PLACEHOLDER",
        body: "Diagnosed and resolved customer technical issues; contributed to documentation and process improvements.",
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
