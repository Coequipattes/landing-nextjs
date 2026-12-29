import type { ServicePageData } from "@/content/service-pages/types";
import { env } from "@/lib/env";

// Le root est en noindex par défaut (404, admin) ; seul le layout `_public`
// ouvre l'indexation.
export const INDEXABLE = {
  name: "robots",
  content:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
};

type PageHead = {
  title: string;
  description: string;
  url: string;
  image: string;
  imageAlt: string;
};

// Title, description, canonical absolu, Open Graph et Twitter card d'une page.
export function pageHead(page: PageHead) {
  return {
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      { property: "og:url", content: page.url },
      { property: "og:type", content: "website" },
      { property: "og:image", content: page.image },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: page.imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: page.title },
      { name: "twitter:description", content: page.description },
      { name: "twitter:image", content: page.image },
      { name: "twitter:image:alt", content: page.imageAlt },
    ],
    links: [{ rel: "canonical", href: page.url }],
  };
}

export function serviceHead(data: ServicePageData) {
  return pageHead({
    title: data.metaTitle,
    description: data.metaDescription,
    url: `${env.siteUrl}/${data.slug}`,
    image: `${env.siteUrl}/og-service/${data.slug}/opengraph-image`,
    imageAlt: data.hero.imageAlt || data.serviceSchema.name,
  });
}
