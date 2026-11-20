import Image from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface MediaFrameProps {
  /** Photo URL; when missing the `fallback` (usually a <BlindGraphic>) is shown. */
  src?: string;
  alt: string;
  fallback: ReactNode;
  /** Responsive `sizes` hint for the browser. */
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Fills its parent with a photo, or with the drawn fallback when no photo exists.
 * `unoptimized` because the site runs on Cloudflare Workers without an image
 * optimiser — the source files are already sized webp.
 */
export function MediaFrame({
  src,
  alt,
  fallback,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority = false,
  className,
}: MediaFrameProps) {
  if (!src) return <>{fallback}</>;

  return (
    <div className={cn("relative h-full w-full", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized
        className="object-cover"
      />
    </div>
  );
}
