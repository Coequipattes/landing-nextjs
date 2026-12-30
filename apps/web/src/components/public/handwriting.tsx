import { cn } from "@coequipattes/ui/lib/utils";
import { HANDWRITING, type HandwrittenWord } from "@/content/handwriting";

/** Mot écrit de la main de Manon : dessin à l'écran, vrai texte pour les
    lecteurs d'écran et Google. La taille se règle par la largeur. */
export function Handwriting({
  word,
  className,
}: {
  word: HandwrittenWord;
  className?: string;
}) {
  const { width, height, path } = HANDWRITING[word];

  return (
    <>
      <span className="sr-only">{word} </span>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        fill="currentColor"
        aria-hidden="true"
        className={cn("block h-auto", className)}
      >
        <path d={path} />
      </svg>
    </>
  );
}
