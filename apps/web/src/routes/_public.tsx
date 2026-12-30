import { Outlet, createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Nav } from "@/components/public/nav";
import { Footer } from "@/components/public/footer";
import { MobileCtaBar } from "@/components/public/mobile-cta-bar";
import { JsonLd } from "@/components/public/json-ld";
import { getVisibleReviews } from "@/lib/google-reviews";
import pageTransitions from "@/lib/page-transitions.js?raw";
import { INDEXABLE } from "@/lib/service-head";

// Lu par TrustLine (note et nombre d'avis).
const getLayoutReviews = createServerFn({ method: "GET" }).handler(async () =>
  getVisibleReviews(),
);

export const Route = createFileRoute("/_public")({
  loader: () => getLayoutReviews(),
  head: () => ({
    meta: [INDEXABLE],
    scripts: [{ children: pageTransitions }],
  }),
  component: PublicLayout,
});

function PublicLayout() {
  return (
    <>
      <JsonLd />
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:font-semibold focus:text-primary-foreground"
      >
        Aller au contenu
      </a>
      <Nav />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  );
}
