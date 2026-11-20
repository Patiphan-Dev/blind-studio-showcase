import { SectionHeading } from "@/components/site/section-heading";
import { FAQ_ITEMS } from "@/content/faq";

/** Native <details> accordion — accessible and works without JavaScript. */
export function FaqSection() {
  return (
    <section className="wrap py-12">
      <SectionHeading
        eyebrow="คำถามที่พบบ่อย"
        title="ก่อนสั่งทำม่าน ลูกค้ามักถามเรื่องนี้"
        action={{ href: "/contact", label: "ถามเพิ่มเติม" }}
      />
      <div className="mt-8 divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
        {FAQ_ITEMS.map((item) => (
          <details key={item.question} className="group py-4">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-[family-name:var(--font-display)] text-base md:text-lg">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-[var(--color-accent)] transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 max-w-3xl text-sm text-[var(--color-ink-soft)]">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
