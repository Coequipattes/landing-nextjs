import type { ServicePageData } from "@/content/service-pages/types";
import { env } from "@/lib/env";
import {
  BUSINESS_ID,
  serializeJsonLd,
  serviceNode,
  WEBSITE_ID,
} from "@/lib/structured-data";

export function ServiceJsonLd({ data }: { data: ServicePageData }) {
  const siteUrl = env.siteUrl;
  const pageUrl = `${siteUrl}/${data.slug}`;

  const graph = [
    serviceNode(data),
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: data.metaTitle,
      description: data.metaDescription,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": BUSINESS_ID },
      mainEntity: { "@id": `${pageUrl}#service` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumbs` },
      inLanguage: "fr-FR",
      primaryImageOfPage: data.hero.image.startsWith("TODO")
        ? undefined
        : { "@type": "ImageObject", url: `${siteUrl}${data.hero.image}` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumbs`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: data.serviceSchema.name,
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: data.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD payload escaped with < — matches src/components/public/json-ld.tsx pattern.
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(graph) }}
    />
  );
}
