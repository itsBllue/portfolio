import { NextResponse } from "next/server";
import { bundles } from "@/content/site";

type Brief = {
  name?: string;
  email?: string;
  discord?: string;
  bundle?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  website?: string; // honeypot
};

const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  // The site's form posts FormData (assets/system.js); JSON is still accepted.
  let body: Brief & { contact?: string };
  try {
    const type = req.headers.get("content-type") || "";
    body = type.includes("application/json")
      ? await req.json()
      : (Object.fromEntries(await req.formData()) as Record<string, string>);
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }
  // One "Email or Discord username" field: an address goes to email, anything else to Discord.
  const contact = clean(body.contact, 200);
  if (contact && !body.email && !body.discord) {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) body.email = contact;
    else body.discord = contact;
  }

  // Bots fill the hidden field; pretend it worked.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const brief = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    discord: clean(body.discord, 100),
    bundle: bundles.find((b) => b.id === body.bundle)?.name ?? "Not specified",
    budget: clean(body.budget, 50) || "Not specified",
    timeline: clean(body.timeline, 50) || "Not specified",
    message: clean(body.message, 5000),
  };

  if (!brief.name || !brief.message || (!brief.email && !brief.discord)) {
    return NextResponse.json({ error: "missing_fields" }, { status: 422 });
  }
  if (brief.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brief.email)) {
    return NextResponse.json({ error: "invalid_email" }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;
  const from = process.env.QUOTE_FROM_EMAIL;
  if (!key || !to || !from) {
    console.error("Quote form is not configured: set RESEND_API_KEY, QUOTE_TO_EMAIL and QUOTE_FROM_EMAIL.");
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const rows = [
    ["Building", brief.bundle],
    ["Name", brief.name],
    ["Email", brief.email || "—"],
    ["Discord", brief.discord || "—"],
    ["Budget", brief.budget],
    ["Timeline", brief.timeline],
  ];
  const html = `
    <h2>New brief: ${escape(brief.bundle)}</h2>
    <table cellpadding="6">${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escape(v)}</td></tr>`).join("")}</table>
    <p style="white-space:pre-wrap">${escape(brief.message)}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to,
      reply_to: brief.email || undefined,
      subject: `New brief from ${brief.name}: ${brief.bundle}`,
      html,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
