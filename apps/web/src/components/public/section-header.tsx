import type { ReactNode } from "react";

export function SectionHeader({
  label,
  title,
  subtitle,
}: {
  label: string;
  title?: ReactNode;
  subtitle?: string;
}) {
  // Sans titre, le libellé devient le titre de section (jamais de <h2> vide).
  const Label = title ? "div" : "h2";

  return (
    <div className="text-center mb-10 md:mb-14">
      <div className="inline-flex items-center gap-3 mb-4">
        <span className="block w-8 h-px bg-primary/40" />
        <Label className="text-[0.8rem] uppercase tracking-[4px] text-primary font-semibold">
          {label}
        </Label>
        <span className="block w-8 h-px bg-primary/40" />
      </div>
      {title && (
        <h2 className="font-display text-[1.75rem] md:text-[3rem] font-bold text-foreground leading-[1.2] text-balance">
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="mt-4 md:mt-5 text-base md:text-[1.15rem] text-muted-foreground max-w-[700px] mx-auto leading-[1.7] text-balance">
          {subtitle}
        </p>
      )}
    </div>
  );
}
