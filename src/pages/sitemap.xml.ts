import type { APIRoute } from "astro";
import { SITE } from "@/data/site";
import { masjidPath } from "@/lib/links";
import { getMasjids } from "@/lib/masjids";

export const GET: APIRoute = async () => {
  const masjids = await getMasjids();
  const paths = ["/", "/whats-new/", ...masjids.map(masjidPath)];
  const urls = paths
    .map((path) => `  <url><loc>${SITE.url}${path}</loc></url>`)
    .join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
