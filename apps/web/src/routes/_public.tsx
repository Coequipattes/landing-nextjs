import { Outlet, createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Nav } from "@/components/public/nav";
import { Footer } from "@/components/public/footer";
import { JsonLd } from "@/components/public/json-ld";
import { getReviews } from "@/lib/google-reviews";

const getLayoutReviews = createServerFn({ method: "GET" }).handler(async () =>
  getReviews(),
);

export const Route = createFileRoute("/_public")({
  loader: () => getLayoutReviews(),
  component: PublicLayout,
});

function PublicLayout() {
  const reviews = Route.useLoaderData();

  return (
    <>
      <JsonLd reviews={reviews} />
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
    </>
  );
}
