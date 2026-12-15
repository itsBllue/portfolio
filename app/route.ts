import { homePage } from "@/lib/page";

// The home page is a static HTML document built from content/site.ts (see lib/page.ts).
export const dynamic = "force-static";

export function GET() {
  return new Response(homePage(), { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
