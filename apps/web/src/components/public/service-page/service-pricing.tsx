import { PriceCard } from "@coequipattes/ui/components/price-card";
import { getPriceCardBySlug } from "@/content/pricing-data";
import type { ServicePageData } from "@/content/service-pages/types";
import { getServiceLink } from "@/content/service-links";
import { requestContact } from "@/lib/contact-request";
import { SectionHeader } from "../section-header";

export function ServicePricing({ data }: { data: ServicePageData }) {
  const cards = data.pricing.cardSlugs
    .map((slug) => getPriceCardBySlug(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const topic = getServiceLink(data.slug)?.label ?? data.serviceSchema.name;

  return (
    <section id="tarifs" className="py-16 md:py-25 px-6 bg-secondary">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader
          label="Tarifs"
          title="Des offres transparentes"
          subtitle={data.pricing.highlight}
        />
        <div className="flex flex-wrap justify-center gap-6">
          {cards.map((card) => (
            <PriceCard
              key={card.slug}
              title={card.title}
              price={
                <>
                  {card.price}
                  {card.unit && (
                    <small className="text-[1.2rem] font-normal text-muted-foreground">
                      {card.unit}
                    </small>
                  )}
                </>
              }
              subtitle={card.description}
              features={card.features}
              href="#contact"
              onCtaClick={() =>
                requestContact({
                  topic,
                  offer: `${card.title} (${card.price}${card.unit ?? ""})`,
                })
              }
              popular={card.featured}
              className={`w-full max-w-md sm:w-[calc(50%-0.75rem)] ${
                cards.length === 4
                  ? "lg:w-[calc(25%-1.125rem)]"
                  : "lg:w-[calc(33.333%-1rem)]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
