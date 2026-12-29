import { Outlet, createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Nav } from "@/components/public/nav";
import { Footer } from "@/components/public/footer";
import { MobileCtaBar } from "@/components/public/mobile-cta-bar";
import { JsonLd } from "@/components/public/json-ld";
import { getReviews } from "@/lib/google-reviews";
import { INDEXABLE } from "@/lib/service-head";

// Lu par TrustLine (note et nombre d'avis).
const getLayoutReviews = createServerFn({ method: "GET" }).handler(async () =>
  getReviews(),
);

export const Route = createFileRoute("/_public")({
  loader: () => getLayoutReviews(),
  head: () => ({ meta: [INDEXABLE] }),
  component: PublicLayout,
});

function PublicLayout() {
  return (
    <>
      <JsonLd />
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  );
}
