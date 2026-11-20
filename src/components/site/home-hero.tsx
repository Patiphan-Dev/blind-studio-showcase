import { ArrowRightIcon } from "@/components/icons";
import { BlindGraphic } from "@/components/site/blind-graphic";
import { MediaFrame } from "@/components/site/media-frame";
import { ButtonLink } from "@/components/ui/button";
import { MEDIA_IDS, staticMedia } from "@/lib/media";

interface HomeHeroProps {
  title: string;
  subtitle: string;
}

export function HomeHero({ title, subtitle }: HomeHeroProps) {
  return (
    <section className="wrap grid gap-10 py-14 md:grid-cols-[1.1fr_0.9fr] md:py-20">
      <div className="flex flex-col justify-center rise">
        <p className="eyebrow flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] float-y" />
          ม่านม้วน · มู่ลี่ · งานตกแต่งช่องแสง
        </p>
        <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-5 max-w-xl text-[var(--color-ink-soft)]">{subtitle}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/products" className="hover-arrow">
            ดูสินค้าทั้งหมด
            <ArrowRightIcon width={16} height={16} />
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            ปรึกษาการติดตั้ง
          </ButtonLink>
        </div>
      </div>
      <div className="relative aspect-4/3 overflow-hidden border border-[var(--color-ink)] md:aspect-auto">
        <MediaFrame
          src={staticMedia(MEDIA_IDS.hero)}
          alt="ห้องนั่งเล่นติดม่านม้วนซีบร้าโทนสีอบอุ่น"
          sizes="(min-width: 768px) 45vw, 100vw"
          priority
          fallback={<BlindGraphic seed="home-hero" categorySlug="zebra-blind" />}
        />
      </div>
    </section>
  );
}
