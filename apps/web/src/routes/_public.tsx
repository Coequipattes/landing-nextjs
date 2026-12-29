import { Outlet, createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/public/nav";
import { Footer } from "@/components/public/footer";
import { JsonLd } from "@/components/public/json-ld";
import { INDEXABLE } from "@/lib/service-head";

export const Route = createFileRoute("/_public")({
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
    </>
  );
}
