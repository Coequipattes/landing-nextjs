import { createFileRoute } from "@tanstack/react-router";
import { servicePages } from "@/content/service-pages";
import { env } from "@/lib/env";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const baseUrl = env.siteUrl.replace(/\/$/, "");

        // Pas de lastmod : une date non fiable (ex. l'heure de la requête) est
        // ignorée par Google, comme changefreq et priority.
        const urls = [
          baseUrl,
          ...servicePages.map((page) => `${baseUrl}/${page.slug}`),
        ].map((loc) => `  <url><loc>${loc}</loc></url>`);

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;

        return new Response(xml, {
          headers: { "Content-Type": "application/xml" },
        });
      },
    },
  },
});
