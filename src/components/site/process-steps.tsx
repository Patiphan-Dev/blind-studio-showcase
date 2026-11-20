import { RulerIcon, SwatchIcon, WrenchIcon } from "@/components/icons";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { SERVICE_TERMS as T } from "@/content/pricing";

const STEPS = [
  {
    n: "01",
    title: "นัดวัดพื้นที่",
    body: `ทีมงานเข้าวัดขนาดช่องแสงหน้างานจริง ดูทิศทางแดดและการใช้งานของแต่ละห้อง วัดฟรีใน${T.freeMeasureArea}`,
    Icon: RulerIcon,
  },
  {
    n: "02",
    title: "เลือกวัสดุและรุ่น",
    body: "เทียบเนื้อผ้า ระดับการกันแสง สีและระบบกลไกกับแสงจริงในห้อง พร้อมใบเสนอราคาแยกรายช่องภายใน 24 ชั่วโมง",
    Icon: SwatchIcon,
  },
  {
    n: "03",
    title: "ผลิตและติดตั้ง",
    body: `ผลิตตามขนาดภายใน ${T.leadTimeRoller} (มู่ลี่ ${T.leadTimeWood}) ติดตั้งตามคิวที่นัด เก็บงานเรียบร้อย พร้อมแนะนำวิธีดูแลรักษา`,
    Icon: WrenchIcon,
  },
];

export function ProcessSteps() {
  return (
    <section className="wrap py-12">
      <SectionHeading eyebrow="ขั้นตอนการทำงาน" title="ตั้งแต่วัดพื้นที่จนติดตั้งเสร็จ" />
      <div className="mt-8 grid gap-px border border-[var(--color-line)] bg-[var(--color-line)] md:grid-cols-3">
        {STEPS.map((step, i) => (
          <Reveal key={step.n} delay={i * 90} className="bg-[var(--color-paper)]">
            <div className="group h-full p-6">
              <div className="flex items-center justify-between">
                <p className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-accent)]">
                  {step.n}
                </p>
                <span className="text-[var(--color-ink-faint)] transition-colors group-hover:text-[var(--color-accent)]">
                  <step.Icon width={24} height={24} />
                </span>
              </div>
              <h3 className="mt-3 text-lg">{step.title}</h3>
              <p className="mt-2 text-sm text-[var(--color-ink-soft)]">{step.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
