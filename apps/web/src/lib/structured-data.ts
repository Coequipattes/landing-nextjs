import { COVERAGE } from "@/content/coverage";
import { getPriceCardBySlug, parsePrice } from "@/content/pricing-data";
import type { ServicePageData } from "@/content/service-pages/types";
import { env } from "@/lib/env";

export const BUSINESS_ID = `${env.siteUrl}/#business`;
export const WEBSITE_ID = `${env.siteUrl}/#website`;

export function areaServed(data?: ServicePageData) {
  const cities = data?.area?.city ? [data.area.city] : COVERAGE.communes;
  return cities.map((name) => ({ "@type": "City", name }));
}

// Offre dérivée des cartes tarifaires affichées sur la page du service :
// le JSON-LD ne peut pas diverger des prix visibles.
export function serviceOffer(data: ServicePageData) {
  const cards = data.pricing.cardSlugs.flatMap(
    (slug) => getPriceCardBySlug(slug) ?? [],
  );
  if (cards.length === 0) return undefined;

  const prices = cards.map((card) => parsePrice(card.price));
  if (cards.length > 1) {
    return {
      "@type": "AggregateOffer",
      priceCurrency: "EUR",
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: cards.length,
    };
  }

  const unit = cards[0].unit?.replace("/", "");
  return {
    "@type": "Offer",
    priceCurrency: "EUR",
    price: prices[0],
    ...(unit
      ? {
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            priceCurrency: "EUR",
            price: prices[0],
            unitText: unit,
          },
        }
      : {}),
  };
}

export function serviceNode(data: ServicePageData) {
  const url = `${env.siteUrl}/${data.slug}`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: data.serviceSchema.name,
    serviceType: data.serviceSchema.serviceType,
    description: data.serviceSchema.description,
    url,
    provider: { "@id": BUSINESS_ID },
    areaServed: areaServed(data),
    offers: serviceOffer(data),
  };
}

export function serializeJsonLd(graph: unknown[]) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replace(/</g, "\\u003c");
}
