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
    id: "fivem",
    title: "Writes FiveM scripts and NUI",
    line: "New scripts or reworks, in-game interfaces in React or SolidJS, and MySQL queries that hold up at peak hours.",
    name: "FiveM development",
    skills: ["FiveM", "React", "SolidJS", "TypeScript", "MySQL"],
  },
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
    line: "Figma designs built pixel-close, plus 3D in Three.js like the city above, in typed components your team can maintain.",
    name: "Frontend builds",
    skills: ["TypeScript", "React", "Next.js", "Three.js", "Tailwind CSS", "Figma"],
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
    greeting: "Hi, I'm Tan.",
    /** The hero's second line types each ending in turn (DESIGN.md, Motion). */
    lineStart: "I build things for",
    typed: ["the web.", "gamers.", "apps.", "AI workflows."],
    /** Read by screen readers and shown when motion is reduced. */
    staticLine: "I build things for the web, gamers, apps and AI workflows.",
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
