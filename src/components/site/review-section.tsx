import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { REVIEWS } from "@/content/reviews";

export function ReviewSection() {
  return (
    <section className="wrap py-12">
      <SectionHeading eyebrow="เสียงจากลูกค้า" title="หลังติดตั้งแล้วเป็นอย่างไร" />
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {REVIEWS.map((review, i) => (
          <Reveal key={review.name} delay={i * 90}>
            <figure className="flex h-full flex-col border border-[var(--color-line)] p-6">
              <blockquote className="flex-1 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                “{review.quote}”
              </blockquote>
              <figcaption className="mt-5 border-t border-[var(--color-line)] pt-4 text-sm">
                <span className="font-[family-name:var(--font-display)]">{review.name}</span>
                <span className="block text-xs text-[var(--color-ink-faint)]">{review.context}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
