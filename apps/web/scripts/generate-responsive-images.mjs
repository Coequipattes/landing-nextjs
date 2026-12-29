// Génère les variantes WebP des photos éditoriales (héros des pages) et leur
// manifeste typé. À relancer après ajout ou remplacement d'une photo :
//   pnpm --filter web images
// La galerie n'est pas concernée : ses photos sont gérées depuis l'admin.
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const OUT_DIR = path.join(PUBLIC_DIR, "assets/responsive");
const CONTENT_DIR = path.join(ROOT, "src/content/service-pages");
const MANIFEST = path.join(ROOT, "src/content/responsive-images.ts");
const WIDTHS = [480, 720, 1080];

// Seules les photos réellement référencées par les pages services (+ le héros
// de la home) sont traitées.
const contents = await Promise.all(
  (await readdir(CONTENT_DIR)).map((file) =>
    readFile(path.join(CONTENT_DIR, file), "utf-8"),
  ),
);
const referenced = contents
  .join("\n")
  .matchAll(/image: "(\/(?!uploads\/gallery)[^"]+)"/g);
const sources = [
  ...new Set(["/uploads/manon.jpg", ...[...referenced].map((m) => m[1])]),
].sort();

await rm(OUT_DIR, { recursive: true, force: true });
await mkdir(OUT_DIR, { recursive: true });

const manifest = {};
for (const src of sources) {
  const input = path.join(PUBLIC_DIR, src);
  const { width, height } = await sharp(input).metadata();
  const name = path.parse(src).name;
  const widths = [...new Set(WIDTHS.map((target) => Math.min(target, width)))];
  for (const w of widths) {
    await sharp(input)
      .resize({ width: w })
      .webp({ quality: 74, effort: 6 })
      .toFile(path.join(OUT_DIR, `${name}-${w}.webp`));
  }
  manifest[src] = { width, height, widths };
}

const entries = Object.entries(manifest)
  .map(
    ([src, { width, height, widths }]) =>
      `  "${src}": {\n    width: ${width},\n    height: ${height},\n    widths: [${widths.join(", ")}],\n  },`,
  )
  .join("\n");

await writeFile(
  MANIFEST,
  `// Fichier généré par scripts/generate-responsive-images.mjs, ne pas éditer.\n\nexport const responsiveImages: Record<\n  string,\n  { width: number; height: number; widths: number[] }\n> = {\n${entries}\n};\n`,
);
