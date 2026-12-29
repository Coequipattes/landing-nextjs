import { responsiveImages } from "@/content/responsive-images";

/**
 * <img> avec variantes WebP (`srcset`) et dimensions intrinsèques, d'après le
 * manifeste généré par `pnpm --filter web images`. Une photo absente du
 * manifeste est servie telle quelle.
 */
export function ResponsiveImage({
  src,
  alt,
  sizes,
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  /** Image principale du premier écran (LCP). */
  priority?: boolean;
  className?: string;
}) {
  const image = responsiveImages[src];
  const name = src.slice(src.lastIndexOf("/") + 1, src.lastIndexOf("."));

  return (
    <img
      src={src}
      srcSet={image?.widths
        .map((width) => `/assets/responsive/${name}-${width}.webp ${width}w`)
        .join(", ")}
      sizes={image ? sizes : undefined}
      width={image?.width}
      height={image?.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      className={className}
    />
  );
}
