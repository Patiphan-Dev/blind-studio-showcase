import manifest from "@/lib/media-manifest.json";
import type { ProductWithCategory, Project } from "@/types/domain";

/**
 * Photo lookup. Order of precedence for every slot:
 *   1. a URL stored in the database (`cover_image`, `gallery`) — set from /admin
 *   2. a static file `public/media/<id>.webp` (listed in media-manifest.json at build)
 *   3. nothing → callers fall back to the drawn <BlindGraphic>
 * IDs are documented in docs/MEDIA-PROMPTS.md.
 */
const STATIC_MEDIA: Readonly<Record<string, string>> = manifest;

export const MEDIA_IDS = {
  hero: "hero-home",
  about: "about-showroom",
  category: (slug: string) => `cat-${slug}`,
  product: (slug: string) => `product-${slug}`,
  project: (slug: string) => `project-${slug}`,
} as const;

/** Only same-origin paths and https URLs are rendered; anything else is ignored. */
function safeSrc(src: string | null | undefined): string | undefined {
  const value = src?.trim();
  if (!value) return undefined;
  return value.startsWith("/") || value.startsWith("https://") ? value : undefined;
}

export function staticMedia(id: string): string | undefined {
  return STATIC_MEDIA[id];
}

export function categoryImage(slug: string): string | undefined {
  return staticMedia(MEDIA_IDS.category(slug));
}

export function productImage(product: ProductWithCategory): string | undefined {
  return (
    safeSrc(product.cover_image) ??
    staticMedia(MEDIA_IDS.product(product.slug)) ??
    (product.category ? categoryImage(product.category.slug) : undefined)
  );
}

export function projectImage(project: Project): string | undefined {
  return safeSrc(project.cover_image) ?? staticMedia(MEDIA_IDS.project(project.slug));
}

/** Extra gallery photos from the DB, filtered to renderable URLs. */
export function galleryImages(gallery: string[]): string[] {
  return gallery.map(safeSrc).filter((src): src is string => Boolean(src));
}
