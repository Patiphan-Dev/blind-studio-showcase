import { BlindGraphic } from "@/components/site/blind-graphic";
import { MediaFrame } from "@/components/site/media-frame";
import { galleryImages, projectImage } from "@/lib/media";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/domain";

interface ProjectGalleryProps {
  project: Project;
}

const GRAPHIC_FRAMES = [0, 1, 2, 3];

/** Installation photos (cover first); drawn illustrations when no photo exists. */
export function ProjectGallery({ project }: ProjectGalleryProps) {
  const cover = projectImage(project);
  const photos = cover ? [cover, ...galleryImages(project.gallery)].slice(0, 5) : [];

  if (photos.length === 0) {
    return (
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {GRAPHIC_FRAMES.map((frame) => (
          <div key={frame} className="aspect-4/3 border border-[var(--color-line)]">
            <BlindGraphic seed={project.slug} frame={frame} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-3 sm:grid-cols-2">
      {photos.map((src, i) => (
        <div
          key={src}
          className={cn(
            "relative overflow-hidden border border-[var(--color-line)]",
            i === 0 ? "aspect-16/9 sm:col-span-2" : "aspect-4/3",
          )}
        >
          <MediaFrame
            src={src}
            alt={i === 0 ? project.title : `${project.title} ภาพที่ ${i + 1}`}
            priority={i === 0}
            sizes={i === 0 ? "100vw" : "(min-width: 640px) 50vw, 100vw"}
            fallback={<BlindGraphic seed={project.slug} frame={i} />}
          />
        </div>
      ))}
    </div>
  );
}
