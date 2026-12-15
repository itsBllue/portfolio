import { site } from "@/content/site";
import { cvTable, esc, footer, head, nav, scripts } from "@/lib/page";

/** The /cv page: a quiet page for recruiters, same look as the home page (docs/DESIGN.md). */
export function cvPage() {
  const title = `Experience and CV: ${site.name}, developer in London`;
  const description = "Experience, certifications and education for Tan Baig, full-stack and FiveM developer in London.";
  return `<!doctype html>
<html lang="en-GB">
<head>
${head({ title, description, path: "/cv" })}
</head>
<body>
${nav("/")}
<main id="top">
  <section class="cv" aria-labelledby="cv-h">
    <div class="wrap">
      <h1 id="cv-h">Experience</h1>
      <p class="lead">The short version for recruiters and hiring managers. Looking to hire me for a project instead? <a class="link" href="/#brief">Send a brief</a>.</p>
      <p class="row" style="margin-top:var(--s-6)"><a class="btn btn--secondary" href="${esc(site.cv.pdf)}" rel="noreferrer">Download the CV as a PDF</a></p>
      <h2>Work</h2>
      ${cvTable(site.cv.experience)}
      <h2>Certifications</h2>
      ${cvTable(site.cv.certifications)}
      <h2>Education</h2>
      ${cvTable(site.cv.education)}
    </div>
  </section>
</main>
${footer("/")}
${scripts}
</body>
</html>`;
}
