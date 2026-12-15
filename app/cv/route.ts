import { cvPage } from "@/lib/cv";

export const dynamic = "force-static";

export function GET() {
  return new Response(cvPage(), { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
