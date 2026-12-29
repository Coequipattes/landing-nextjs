import { ToggleChip } from "@coequipattes/ui/components/toggle-chip";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type GalleryImage = {
  src: string;
  title: string;
  category: string;
};

const categories = [
  { key: "all", label: "Tout" },
  { key: "equitation", label: "Équitation" },
  { key: "chiens", label: "Chiens" },
  { key: "chats", label: "Chats" },
];

const categoryNames: Record<string, string> = {
  equitation: "Équitation",
  chiens: "Chiens",
  chats: "Chats",
};

const imageAlt = (img: GalleryImage) =>
  `${img.title}, photo ${categoryNames[img.category] ?? "galerie"}`;

const PAGE_SIZE = 6;

export function Gallery({ images }: { images: GalleryImage[] }) {
  const [filter, setFilter] = useState("all");
  // Sur mobile (1 colonne) on limite fort le premier rendu pour éviter un
  // scroll interminable ; sur desktop (3 colonnes) on peut en montrer plus.
  const [initialLimit, setInitialLimit] = useState(PAGE_SIZE);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const n = window.innerWidth >= 1024 ? 9 : PAGE_SIZE;
    setInitialLimit(n);
    setLimit(n);
  }, []);

  const filtered =
    filter === "all" ? images : images.filter((i) => i.category === filter);

  const visible = filtered.slice(0, limit);
  const remaining = filtered.length - limit;

  const handleFilter = (key: string) => {
    setFilter(key);
    setLimit(initialLimit);
  };

  // <dialog> natif : focus piégé, Échap, retour du focus et arrière-plan inerte
  // sont gérés par le navigateur.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (lightbox === null || !dialog) return;
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  const navigate = (dir: number) =>
    setLightbox((current) =>
      current === null ? null : (current + dir + images.length) % images.length,
    );

  return (
    <>
      <div className="flex justify-center gap-3 mb-12 flex-wrap">
        {categories.map((c) => (
          <ToggleChip
            key={c.key}
            active={filter === c.key}
            aria-pressed={filter === c.key}
            onClick={() => handleFilter(c.key)}
          >
            {c.label}
          </ToggleChip>
        ))}
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
        {visible.map((img) => (
          <button
            key={img.src}
            type="button"
            className="relative w-full mb-4 rounded-2xl overflow-hidden cursor-pointer group break-inside-avoid"
            onClick={() => setLightbox(images.indexOf(img))}
          >
            <img
              src={img.src}
              alt={imageAlt(img)}
              width={600}
              height={400}
              loading="lazy"
              decoding="async"
              className="w-full h-auto transition-transform duration-400 group-hover:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-5 text-left opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
            >
              <span className="text-white text-[1.1rem] mb-1">{img.title}</span>
              <span className="text-blush text-[0.85rem]">
                {categoryNames[img.category]}
              </span>
            </span>
          </button>
        ))}
      </div>

      {remaining > 0 && (
        <div className="flex justify-center mt-10">
          <button
            type="button"
            onClick={() => setLimit((l) => l + PAGE_SIZE)}
            className="px-8 py-3 rounded-full border border-primary/30 text-primary font-medium text-[0.9rem] hover:bg-primary/10 transition-colors duration-300 cursor-pointer"
          >
            Voir plus ({remaining} photo{remaining > 1 ? "s" : ""})
          </button>
        </div>
      )}

      {/* Lightbox */}
      {lightbox !== null && (
        <dialog
          ref={dialogRef}
          aria-label="Photo agrandie"
          className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-black/95 flex items-center justify-center p-4 sm:p-10 backdrop-blur-[10px]"
          onClose={() => setLightbox(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) e.currentTarget.close();
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") navigate(-1);
            if (e.key === "ArrowRight") navigate(1);
          }}
        >
          <div className="relative max-w-[90vw] max-h-[90vh]">
            <button
              type="button"
              aria-label="Fermer"
              className="absolute -top-12 right-0 w-10 h-10 bg-primary rounded-full flex items-center justify-center cursor-pointer hover:bg-primary/80 transition-colors duration-200 text-primary-foreground font-bold"
              onClick={() => dialogRef.current?.close()}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label="Photo précédente"
              className="absolute top-1/2 -translate-y-1/2 left-2 sm:-left-[70px] w-[50px] h-[50px] bg-primary/60 sm:bg-primary/30 rounded-full flex items-center justify-center cursor-pointer hover:bg-primary transition-colors duration-200 backdrop-blur-[10px] text-primary-foreground"
              onClick={() => navigate(-1)}
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>

            <img
              src={images[lightbox].src}
              alt={imageAlt(images[lightbox])}
              width={1200}
              height={800}
              className="max-w-full max-h-[85vh] rounded-xl shadow-[0_20px_80px_rgba(0,0,0,0.5)] object-contain"
            />

            <button
              type="button"
              aria-label="Photo suivante"
              className="absolute top-1/2 -translate-y-1/2 right-2 sm:-right-[70px] w-[50px] h-[50px] bg-primary/60 sm:bg-primary/30 rounded-full flex items-center justify-center cursor-pointer hover:bg-primary transition-colors duration-200 backdrop-blur-[10px] text-primary-foreground"
              onClick={() => navigate(1)}
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>

            <div
              aria-live="polite"
              className="absolute -bottom-15 left-0 right-0 text-center"
            >
              <p className="text-white text-[1.2rem] mb-1">
                {images[lightbox].title}
              </p>
              <p className="text-blush text-[0.95rem]">
                {categoryNames[images[lightbox].category]}
              </p>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
