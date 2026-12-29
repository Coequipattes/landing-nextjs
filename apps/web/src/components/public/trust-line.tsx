import { cn } from "@coequipattes/ui/lib/utils";
import { getRouteApi } from "@tanstack/react-router";
import { Star } from "lucide-react";

const layout = getRouteApi("/_public");

export function TrustLine({
  facts,
  reviewsHref,
  className,
}: {
  facts: string[];
  reviewsHref: string;
  className?: string;
}) {
  const visible = layout.useLoaderData().filter((r) => r.visible !== false);
  const average = (
    visible.reduce((sum, r) => sum + r.rating, 0) / visible.length
  )
    .toFixed(1)
    .replace(".", ",");

  return (
    <ul
      className={cn(
        "flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.9rem] text-muted-foreground",
        className,
      )}
    >
      {visible.length > 0 && (
        <li>
          <a
            href={reviewsHref}
            className="inline-flex min-h-6 items-center gap-1.5 underline decoration-primary/40 underline-offset-4 transition-colors hover:text-foreground"
          >
            <Star
              className="size-4 fill-primary text-primary"
              aria-hidden="true"
            />
            {average}/5 sur {visible.length} avis Google
          </a>
        </li>
      )}
      {facts.map((fact) => (
        <li key={fact} className="flex min-h-6 items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block size-1.5 rounded-full bg-primary"
          />
          {fact}
        </li>
      ))}
    </ul>
  );
}
