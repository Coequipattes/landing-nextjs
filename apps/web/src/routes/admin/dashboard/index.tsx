import { createFileRoute, redirect } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { verifySession } from "@/lib/auth";
import { getGalleryItems } from "@/lib/gallery";
import { getReviews } from "@/lib/google-reviews";

const getDashboardData = createServerFn({ method: "GET" }).handler(async () => {
  // Une server function a sa propre URL, hors de /admin : elle se protège seule.
  if (!(await verifySession())) throw redirect({ to: "/admin/login" });

  const gallery = await getGalleryItems();
  const reviews = await getReviews();
  return {
    galleryCount: gallery.length,
    reviewsCount: reviews.length,
    visibleReviewsCount: reviews.filter((r) => r.visible).length,
  };
});

export const Route = createFileRoute("/admin/dashboard/")({
  loader: () => getDashboardData(),
  component: Dashboard,
});

function Dashboard() {
  const { galleryCount, reviewsCount, visibleReviewsCount } =
    Route.useLoaderData();

  const stats = [
    { value: galleryCount, label: "Photos en galerie" },
    { value: reviewsCount, label: "Avis Google total" },
    { value: visibleReviewsCount, label: "Avis visibles" },
  ];

  return (
    <div>
      <h1 className="mb-6 font-display text-3xl md:mb-8">Dashboard</h1>

      <div className="grid gap-3 sm:grid-cols-3 md:gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 sm:block sm:p-6"
          >
            <div className="min-w-12 font-display text-3xl text-rose">
              {stat.value}
            </div>
            <div className="text-sm text-muted-foreground sm:mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
