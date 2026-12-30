import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Contact } from "@/components/public/contact";
import { Gallery } from "@/components/public/gallery";
import { Hero } from "@/components/public/hero";
import { ProcessTimeline } from "@/components/public/process-timeline";
import { SectionHeader } from "@/components/public/section-header";
import { ServicesHub } from "@/components/public/services-hub";
import { Testimonials } from "@/components/public/testimonials";
import { env } from "@/lib/env";
import { getSizedGalleryItems } from "@/lib/gallery";
import { getVisibleReviews } from "@/lib/google-reviews";
import { pageHead } from "@/lib/service-head";

const getHomeData = createServerFn({ method: "GET" }).handler(async () => {
  const [gallery, reviews] = await Promise.all([
    getSizedGalleryItems(),
    getVisibleReviews(),
  ]);
  return { gallery, reviews };
});

export const Route = createFileRoute("/_public/")({
  loader: () => getHomeData(),
  head: () =>
    pageHead({
      title:
        "Pet Sitter à Vannes — Garde Chien, Chat & Animaux | Co'équi'pattes",
      description:
        "Garde de chien et de chat à Vannes et dans le Morbihan. Pet-sitter à domicile, visites, promenades. Monitrice d'équitation diplômée. Avis 5★ Google.",
      url: env.siteUrl,
      image: `${env.siteUrl}/opengraph-image`,
      imageAlt: "Co'équi'pattes — cours d'équitation & pet-sitting à Vannes",
    }),
  component: Home,
});

function Home() {
  const { gallery, reviews } = Route.useLoaderData();

  return (
    <>
      <Hero />
      <ServicesHub />
      <Testimonials reviews={reviews} />
      <ProcessTimeline />
      <section id="galerie" className="py-16 md:py-25 px-6">
        <div className="max-w-[1200px] mx-auto">
          <SectionHeader label="Galerie" />
          <Gallery images={gallery} />
        </div>
      </section>
      <Contact />
    </>
  );
}
