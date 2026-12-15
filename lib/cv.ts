import { site } from "@/content/site";
import { esc, footer, head, nav, scripts } from "@/lib/page";

type Entry = { role: string; org: string; period: string; body?: string };

const group = (title: string, entries: Entry[]) => `<div class="cv__group">
        <h2>${esc(title)}</h2>
        <ul class="rows">${entries
          .map(
            (e) =>
              `<li><span class="rows__name">${esc(e.role)}<span class="t-small muted">${esc(e.org)}</span>${e.body ? `<span class="cv__body">${esc(e.body)}</span>` : ""}</span><span class="rows__value">${esc(e.period.replace(/PLACEHOLDER/g, "").replace(/^\s*–\s*|\s*–\s*$/g, "").trim() || "Present")}</span></li>`,
          )
          .join("")}</ul>
      </div>`;

export function cvPage() {
  const title = `Experience and CV: ${site.name}, developer in London`;
  const description = "Experience, certifications and education for Tan Baig, full-stack and FiveM developer in London.";
  return `<!doctype html>
<html lang="en-GB" data-type="software" data-radius="soft" data-ground="sand" data-buttons="solid" data-motion>
<head>
${head({ title, description, path: "/cv" })}
<style>
  .cv { min-height: 100svh; padding-block: calc(var(--nav) + var(--s-9)) var(--s-9); }
  .cv__group { margin-top: var(--s-8); display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: var(--s-5); }
  .cv__group h2 { font-size: var(--t-h3); }
  .cv .rows__name { display: flex; flex-direction: column; gap: 4px; }
  .cv__body { font-weight: 400; max-width: 62ch; }
  @media (max-width: 767px) { .cv__group { grid-template-columns: 1fr; } }
</style>
</head>
<body>
${nav("/")}
<main id="top">
  <section class="cv" aria-labelledby="cv-h">
    <div class="wrap">
      <h1 id="cv-h">Experience</h1>
      <p class="t-lead measure">The short version for recruiters and hiring managers. Looking to hire me for a project instead? <a class="link" href="/#brief">Send a brief</a>.</p>
      <div class="btn-row"><a class="btn btn--secondary" href="${esc(site.cv.pdf)}" rel="noreferrer">Download the CV as a PDF</a></div>
      ${group("Work", site.cv.experience)}
      ${group("Certifications", site.cv.certifications)}
      ${group("Education", site.cv.education)}
    </div>
  </section>
</main>
${footer("/")}
${scripts}
</body>
</html>`;
}
