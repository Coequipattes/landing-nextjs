import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { imageSizeFromFile } from "image-size/fromFile";

export type GalleryItem = {
  src: string;
  title: string;
  category: string;
};

export type SizedGalleryItem = GalleryItem & {
  width?: number;
  height?: number;
};

const DATA_PATH = path.join(process.cwd(), "src/data/gallery.json");
const UPLOAD_DIR = path.join(process.cwd(), "public/uploads/gallery");

export async function getGalleryItems(): Promise<GalleryItem[]> {
  try {
    const raw = await readFile(DATA_PATH, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") {
      console.warn(`gallery.json introuvable à ${DATA_PATH}, retour []`);
      return [];
    }
    throw err;
  }
}

// Un fichier uploadé n'est jamais modifié (nom unique) : on ne le mesure qu'une fois.
const sizeCache = new Map<string, { width: number; height: number }>();

async function readImageSize(src: string) {
  const cached = sizeCache.get(src);
  if (cached) return cached;
  try {
    const { width, height, orientation } = await imageSizeFromFile(
      path.join(process.cwd(), "public", src),
    );
    // Orientation EXIF 5 à 8 : le navigateur affiche la photo tournée de 90°.
    const size =
      orientation && orientation >= 5
        ? { width: height, height: width }
        : { width, height };
    sizeCache.set(src, size);
    return size;
  } catch (err) {
    console.warn(`dimensions illisibles pour ${src}`, err);
    return {};
  }
}

// Les vraies dimensions réservent la bonne place avant le chargement. Sans
// elles, la page s'allonge pendant le défilement et les ancres (#contact)
// s'arrêtent trop tôt.
export async function getSizedGalleryItems(): Promise<SizedGalleryItem[]> {
  const items = await getGalleryItems();
  return Promise.all(
    items.map(async (item) => ({
      ...item,
      ...(await readImageSize(item.src)),
    })),
  );
}

export async function saveGalleryItems(items: GalleryItem[]) {
  await writeFile(DATA_PATH, JSON.stringify(items, null, 2));
}

export class InvalidImageError extends Error {}

// Toujours réencodé en JPEG : un fichier qui n'est pas une image est refusé.
// `autoOrient` : un téléphone enregistre le sens de la photo dans l'EXIF, que le
// réencodage supprime. Sans lui, une photo prise à la verticale s'affiche couchée.
export async function encodePhoto(buffer: Buffer): Promise<Buffer> {
  const { default: sharp } = await import("sharp");
  try {
    return await sharp(buffer)
      .autoOrient()
      .resize(1200, 1200, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 80 })
      .toBuffer();
  } catch (cause) {
    throw new InvalidImageError(
      "Photo illisible. Essayez avec une image JPEG ou PNG.",
      { cause },
    );
  }
}

export async function addGalleryImage(
  file: File,
  title: string,
  category: string,
): Promise<GalleryItem> {
  await mkdir(UPLOAD_DIR, { recursive: true });

  const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.jpg`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const image = await encodePhoto(buffer);
  await writeFile(path.join(UPLOAD_DIR, filename), image);

  const src = `/uploads/gallery/${filename}`;
  const item: GalleryItem = { src, title, category };

  const items = await getGalleryItems();
  items.push(item);
  await saveGalleryItems(items);

  return item;
}

export async function deleteGalleryImage(src: string) {
  const items = await getGalleryItems();
  // Uniquement une photo de la galerie : `src` vient de la requête et pourrait
  // viser un autre fichier (`/../...`).
  if (!items.some((i) => i.src === src)) return;
  const filtered = items.filter((i) => i.src !== src);
  await saveGalleryItems(filtered);

  // Delete file
  const filepath = path.join(UPLOAD_DIR, path.basename(src));
  try {
    await unlink(filepath);
  } catch {
    // File may not exist
  }
}

export async function updateGalleryImage(
  src: string,
  updates: Partial<Pick<GalleryItem, "title" | "category">>,
) {
  const items = await getGalleryItems();
  const item = items.find((i) => i.src === src);
  if (!item) throw new Error("Image not found");
  if (updates.title) item.title = updates.title;
  if (updates.category) item.category = updates.category;
  await saveGalleryItems(items);
}
