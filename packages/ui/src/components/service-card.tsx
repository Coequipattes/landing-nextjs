import * as React from "react";

import { cn } from "../lib/utils";
import { Card, CardDescription, CardTitle } from "./card";
import { IconMedallion } from "./icon-medallion";

function ServiceCard({
  icon,
  title,
  teaser,
  price,
  href,
  cta = "Découvrir",
  className,
  onCtaClick,
}: {
  icon: React.ReactNode;
  title: React.ReactNode;
  teaser: React.ReactNode;
  price?: React.ReactNode;
  href: string;
  cta?: string;
  className?: string;
  onCtaClick?: () => void;
}) {
  return (
    <Card
      interactive
      data-transition-card={href}
      className={cn("group relative h-full", className)}
    >
      <div className="flex items-center gap-4">
        <IconMedallion>{icon}</IconMedallion>
        <CardTitle>{title}</CardTitle>
      </div>
      <CardDescription className="flex-1">{teaser}</CardDescription>
      <div className="mt-2 flex items-center justify-between gap-4">
        {price ? (
          <span className="font-display text-lg font-semibold text-primary">
            {price}
          </span>
        ) : (
          <span />
        )}
        <a
          href={href}
          onClick={onCtaClick}
          className="inline-flex items-center gap-1.5 rounded-2xl text-sm font-semibold text-primary after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring after:content-['']"
        >
          <span>
            {cta}
            <span className="sr-only"> : {title}</span>
          </span>
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          >
            →
          </span>
        </a>
      </div>
    </Card>
  );
}

export { ServiceCard };
