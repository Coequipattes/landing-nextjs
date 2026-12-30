import { Button } from "@coequipattes/ui/components/button";
import { Input } from "@coequipattes/ui/components/input";
import { NativeSelect } from "@coequipattes/ui/components/native-select";
import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { AdminNotice, useAdminAction } from "@/components/admin/notice";
import { galleryCategoryNames } from "@/content/gallery-categories";
import { adminFetch } from "@/lib/admin-api";

export const Route = createFileRoute("/admin/dashboard/galerie")({
  component: GaleriePage,
});

type GalleryItem = {
  src: string;
  title: string;
  category: string;
};

const categoryOptions = Object.entries(galleryCategoryNames).map(
  ([value, label]) => (
    <option key={value} value={value}>
      {label}
    </option>
  ),
);

function GaleriePage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const { attempt, notice, dismiss } = useAdminAction();

  const loadItems = useCallback(async () => {
    const res = await adminFetch("/api/admin/galerie");
    setItems(await res.json());
  }, []);

  useEffect(() => {
    attempt(loadItems);
  }, [attempt, loadItems]);

  async function handleUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setUploading(true);
    const form = e.currentTarget;

    await attempt(async () => {
      await adminFetch("/api/admin/galerie", {
        method: "POST",
        body: new FormData(form),
      });
      form.reset();
      await loadItems();
    }, "Photo ajoutée à la fin de la galerie.");
    setUploading(false);
  }

  async function handleDelete(src: string) {
    if (!confirm("Supprimer cette image ?")) return;
    await attempt(async () => {
      await adminFetch("/api/admin/galerie", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ src }),
      });
      await loadItems();
    }, "Photo supprimée.");
  }

  function handleUpdate(src: string, title: string, category: string) {
    return attempt(async () => {
      await adminFetch("/api/admin/galerie", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ src, title, category }),
      });
      await loadItems();
    }, "Photo modifiée.");
  }

  return (
    <div>
      <h1 className="mb-6 font-display text-3xl md:mb-8">Galerie</h1>

      <form
        onSubmit={handleUpload}
        className="mb-6 grid gap-4 rounded-xl border border-border bg-card p-4 md:mb-8 md:p-6 lg:grid-cols-[2fr_2fr_1fr_auto] lg:items-end"
      >
        <div className="min-w-0">
          <label
            htmlFor="upload-file"
            className="mb-1 block text-sm font-medium"
          >
            Image
          </label>
          <Input
            id="upload-file"
            type="file"
            name="file"
            accept="image/*"
            required
            className="py-1.5 pl-1.5 text-sm file:mr-3 file:h-full file:rounded-md file:bg-secondary file:px-3 file:font-medium"
          />
        </div>
        <div className="min-w-0">
          <label
            htmlFor="upload-title"
            className="mb-1 block text-sm font-medium"
          >
            Titre
          </label>
          <Input id="upload-title" type="text" name="title" required />
        </div>
        <div className="min-w-0">
          <label
            htmlFor="upload-category"
            className="mb-1 block text-sm font-medium"
          >
            Catégorie
          </label>
          <NativeSelect id="upload-category" name="category">
            {categoryOptions}
          </NativeSelect>
        </div>
        <Button type="submit" disabled={uploading}>
          {uploading ? "Envoi..." : "Ajouter"}
        </Button>
      </form>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {items.map((item) => (
          <GalleryCard
            key={item.src}
            item={item}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
          />
        ))}
      </div>

      <AdminNotice notice={notice} onDismiss={dismiss} />
    </div>
  );
}

function GalleryCard({
  item,
  onDelete,
  onUpdate,
}: {
  item: GalleryItem;
  onDelete: (src: string) => void;
  onUpdate: (src: string, title: string, category: string) => Promise<boolean>;
}) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(item.title);
  const [category, setCategory] = useState(item.category);

  function startEditing() {
    setTitle(item.title);
    setCategory(item.category);
    setEditing(true);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (await onUpdate(item.src, title, category)) setEditing(false);
  }

  return (
    // Vignette à gauche sur mobile, pour parcourir la liste sans défiler une
    // photo plein écran à la fois.
    <div className="flex overflow-hidden rounded-xl border border-border bg-card sm:block">
      <div className="relative w-24 shrink-0 sm:aspect-square sm:w-full">
        <img
          src={item.src}
          alt={item.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <div className="min-w-0 flex-1 p-3 sm:p-4">
        {editing ? (
          <form onSubmit={handleSubmit} className="space-y-2">
            <Input
              type="text"
              aria-label="Titre"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <NativeSelect
              aria-label="Catégorie"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categoryOptions}
            </NativeSelect>
            <div className="flex gap-2 pt-1">
              <Button type="submit" size="sm" className="h-11 px-3 sm:px-4">
                Sauver
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setEditing(false)}
                className="h-11 px-3 sm:px-4"
              >
                Annuler
              </Button>
            </div>
          </form>
        ) : (
          <div>
            <div className="truncate text-sm font-medium">{item.title}</div>
            <div className="mb-2 text-xs text-muted-foreground">
              {galleryCategoryNames[item.category] ?? item.category}
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={startEditing}
                aria-label={`Modifier ${item.title}`}
                className="h-11 px-3 sm:px-4"
              >
                Modifier
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onDelete(item.src)}
                aria-label={`Supprimer ${item.title}`}
                className="h-11 px-3 sm:px-4"
              >
                Supprimer
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
