// Scans public/media and writes src/lib/media-manifest.json so the site knows,
// at build time, which photos exist. Runs before `next dev` / `next build`
// because the Workers runtime has no filesystem to check at request time.
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const MEDIA_DIR = path.join(ROOT, "public", "media");
const OUT_FILE = path.join(ROOT, "src", "lib", "media-manifest.json");
const IMAGE_EXT = new Set([".webp", ".avif", ".jpg", ".jpeg", ".png"]);

async function listMediaFiles() {
  try {
    return await readdir(MEDIA_DIR);
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

const files = (await listMediaFiles()).filter((f) =>
  IMAGE_EXT.has(path.extname(f).toLowerCase()),
);
const manifest = {};
for (const file of files.sort()) {
  const id = path.basename(file, path.extname(file));
  // Prefer .webp when the same id exists in several formats.
  if (!manifest[id] || file.endsWith(".webp")) manifest[id] = `/media/${file}`;
}

await writeFile(OUT_FILE, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`[media] ${Object.keys(manifest).length} image(s) -> src/lib/media-manifest.json`);
