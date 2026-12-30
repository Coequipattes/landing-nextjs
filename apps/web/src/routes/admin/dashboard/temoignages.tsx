import { Badge } from "@coequipattes/ui/components/badge";
import { Button } from "@coequipattes/ui/components/button";
import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { AdminNotice, useAdminAction } from "@/components/admin/notice";
import { adminFetch } from "@/lib/admin-api";

export const Route = createFileRoute("/admin/dashboard/temoignages")({
  component: TemoignagesPage,
});

type Review = {
  text: string;
  authorName: string;
  authorInitials: string;
  context: string;
  visible: boolean;
};

function TemoignagesPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const { attempt, notice, dismiss } = useAdminAction();

  const loadReviews = useCallback(async () => {
    const res = await adminFetch("/api/admin/reviews");
    setReviews(await res.json());
  }, []);

  useEffect(() => {
    attempt(loadReviews);
  }, [attempt, loadReviews]);

  async function handleRefresh() {
    setRefreshing(true);
    await attempt(async () => {
      await adminFetch("/api/admin/reviews", { method: "POST" });
      await loadReviews();
    }, "Avis à jour.");
    setRefreshing(false);
  }

  async function handleToggle(authorName: string, visible: boolean) {
    await attempt(
      async () => {
        await adminFetch("/api/admin/reviews", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ authorName, visible }),
        });
        await loadReviews();
      },
      visible ? "Avis affiché sur le site." : "Avis masqué du site.",
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between md:mb-8">
        <h1 className="font-display text-3xl">Témoignages</h1>
        <Button type="button" onClick={handleRefresh} disabled={refreshing}>
          {refreshing ? "Rafraîchissement..." : "Rafraîchir depuis Google"}
        </Button>
      </div>

      <div className="space-y-3 md:space-y-4">
        {reviews.map((review) => (
          <article
            key={review.authorName}
            className="rounded-xl border border-border bg-card p-4 md:p-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blush text-sm font-semibold text-primary">
                {review.authorInitials}
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-medium break-words">
                  {review.authorName}
                </h2>
                <div className="text-xs text-muted-foreground">
                  {review.context}
                </div>
              </div>
              <Badge tone={review.visible ? "rose" : "neutral"}>
                {review.visible ? "Visible" : "Masqué"}
              </Badge>
            </div>
            <p
              className={`mt-3 text-sm leading-relaxed break-words ${
                review.visible ? "" : "text-muted-foreground"
              }`}
            >
              {review.text}
            </p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handleToggle(review.authorName, !review.visible)}
              aria-label={`${review.visible ? "Masquer" : "Afficher"} l'avis de ${review.authorName}`}
              className="mt-4 h-11 w-full sm:w-auto"
            >
              {review.visible ? "Masquer du site" : "Afficher sur le site"}
            </Button>
          </article>
        ))}
      </div>

      <AdminNotice notice={notice} onDismiss={dismiss} />
    </div>
  );
}
