import { BlindGraphic } from "@/components/site/blind-graphic";
import { MediaFrame } from "@/components/site/media-frame";
import { galleryImages, productImage } from "@/lib/media";
import type { ProductWithCategory } from "@/types/domain";

interface ProductGalleryProps {
  product: ProductWithCategory;
}

const THUMB_FRAMES = [1, 2, 3];

/** Main image + up to three thumbnails; drawn illustrations when no photo exists. */
export function ProductGallery({ product }: ProductGalleryProps) {
  const cover = productImage(product);
  const photos = cover ? [cover, ...galleryImages(product.gallery)] : [];
  const graphic = (frame: number) => (
    <BlindGraphic seed={product.slug} categorySlug={product.category?.slug} frame={frame} />
  );

  if (photos.length === 0) {
    return (
      <div className="grid gap-3">
        <div className="aspect-4/3 border border-[var(--color-ink)]">{graphic(0)}</div>
        <div className="grid grid-cols-3 gap-3">
          {THUMB_FRAMES.map((frame) => (
            <div key={frame} className="aspect-square border border-[var(--color-line)]">
              {graphic(frame)}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const [main, ...thumbs] = photos;
  return (
    <div className="grid gap-3">
      <div className="relative aspect-4/3 overflow-hidden border border-[var(--color-ink)]">
        <MediaFrame src={main} alt={product.name} priority sizes="(min-width: 1024px) 50vw, 100vw" fallback={graphic(0)} />
      </div>
      {thumbs.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {thumbs.slice(0, 3).map((src, i) => (
            <div key={src} className="relative aspect-square overflow-hidden border border-[var(--color-line)]">
              <MediaFrame src={src} alt={`${product.name} ภาพที่ ${i + 2}`} sizes="20vw" fallback={graphic(i + 1)} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
