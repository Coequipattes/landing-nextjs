import { Pause, Play } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Button } from "@coequipattes/ui/components/button";
import { ReviewCard } from "@coequipattes/ui/components/review-card";
import { SectionHeader } from "./section-header";

type Review = {
  text: string;
  authorName: string;
  authorInitials: string;
  context: string;
  rating: number;
  visible?: boolean;
};

function GoogleBadge({ rating, count }: { rating: string; count: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-10">
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        />
      </svg>
      <span className="text-primary font-semibold text-sm">★ {rating}</span>
      <span className="text-muted-foreground text-sm">
        · {count} avis Google
      </span>
    </div>
  );
}

const SECONDS_PER_CARD = 9;

function MarqueeRow({
  reviews,
  direction,
  paused,
  label,
}: {
  reviews: Review[];
  direction: "left" | "right";
  paused: boolean;
  label: string;
}) {
  const cards = reviews.map((review) => (
    <ReviewCard
      key={`${review.authorName}-${review.text.slice(0, 40)}`}
      rating={review.rating}
      quote={review.text}
      author={review.authorName}
      meta={review.context}
      initials={review.authorInitials}
      clamp={3}
      className="mr-4 w-72 shrink-0"
    />
  ));

  return (
    // biome-ignore lint/a11y/useSemanticElements: zone défilante, un <fieldset> n'aurait pas de sens ici.
    <div
      className="marquee-row focus-visible:-outline-offset-2"
      role="group"
      aria-label={label}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: focusable pour mettre en pause ou défiler au clavier.
      tabIndex={0}
    >
      <div
        className="marquee-track flex"
        data-direction={direction}
        data-paused={paused}
        style={
          {
            "--marquee-duration": `${reviews.length * SECONDS_PER_CARD}s`,
          } as CSSProperties
        }
      >
        <div className="flex">{cards}</div>
        {/* Copie purement visuelle, pour que la boucle soit continue. */}
        <div className="marquee-copy flex" aria-hidden="true">
          {cards}
        </div>
      </div>
    </div>
  );
}

export function Testimonials({ reviews }: { reviews: Review[] }) {
  const [paused, setPaused] = useState(false);
  const visible = reviews.filter((r) => r.visible !== false);

  const avgRating =
    visible.length > 0
      ? (
          visible.reduce((sum, r) => sum + r.rating, 0) / visible.length
        ).toFixed(1)
      : "5.0";

  const half = Math.ceil(visible.length / 2);
  const row1 = visible.slice(0, half);
  const row2 = visible.slice(half);

  return (
    <section
      id="temoignages"
      className="py-16 md:py-25 overflow-hidden bg-background"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader label="Témoignages" title="Ce que disent mes clients" />
      </div>

      <GoogleBadge rating={avgRating} count={visible.length} />

      <div
        className="flex flex-col gap-4"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <MarqueeRow
          reviews={row1}
          direction="left"
          paused={paused}
          label="Avis clients, première rangée"
        />
        <MarqueeRow
          reviews={row2}
          direction="right"
          paused={paused}
          label="Avis clients, seconde rangée"
        />
      </div>

      <div className="marquee-toggle mt-6 flex justify-center">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          {paused ? "Reprendre le défilement" : "Mettre en pause"}
        </Button>
      </div>
    </section>
  );
}
