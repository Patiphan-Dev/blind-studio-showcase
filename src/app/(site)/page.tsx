import { CategoryGrid } from "@/components/site/category-grid";
import { FaqSection } from "@/components/site/faq-section";
import { HomeHero } from "@/components/site/home-hero";
import { ProcessSteps } from "@/components/site/process-steps";
import { ProductCard } from "@/components/site/product-card";
import { ProjectCard } from "@/components/site/project-card";
import { Reveal } from "@/components/site/reveal";
import { ReviewSection } from "@/components/site/review-section";
import { SectionHeading } from "@/components/site/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { getCategories, getProducts } from "@/lib/queries/catalog";
import { getProjects } from "@/lib/queries/projects";
import { getSettings } from "@/lib/queries/settings";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, categories, featured, projects] = await Promise.all([
    getSettings(),
    getCategories(),
    getProducts({ featuredOnly: true, limit: 3 }),
    getProjects({ featuredOnly: true, limit: 2 }),
  ]);

  return (
    <>
      <HomeHero title={settings.hero_title} subtitle={settings.hero_subtitle} />

      <section className="wrap py-12">
        <SectionHeading
          eyebrow="หมวดหมู่สินค้า"
          title="เลือกดูตามประเภทช่องแสง"
          description="ม่านม้วน ม่านซีบร้า มู่ลี่ไม้ มู่ลี่อลูมิเนียม และมุ้งม้วนกันแมลง"
          action={{ href: "/products", label: "สินค้าทั้งหมด" }}
        />
        <CategoryGrid categories={categories} />
      </section>

      {featured.length > 0 && (
        <section className="wrap py-12">
          <SectionHeading
            eyebrow="สินค้าแนะนำ"
            title="รุ่นที่ลูกค้าเลือกบ่อย"
            action={{ href: "/products", label: "ดูทั้งหมด" }}
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product, i) => (
              <Reveal key={product.id} delay={(i % 3) * 80}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <ProcessSteps />

      {projects.length > 0 && (
        <section className="wrap py-12">
          <SectionHeading
            eyebrow="ผลงานติดตั้ง"
            title="งานที่ติดตั้งล่าสุด"
            action={{ href: "/portfolio", label: "ดูผลงานทั้งหมด" }}
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {projects.map((project, i) => (
              <Reveal key={project.id} delay={i * 90}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <ReviewSection />

      <FaqSection />

      <section className="wrap py-12">
        <div className="flex flex-col items-start gap-5 border border-[var(--color-ink)] bg-[var(--color-ink)] p-8 text-[var(--color-paper)] md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <h2 className="text-2xl md:text-3xl">อยากได้ม่านแบบไหน ปรึกษาเราได้</h2>
            <p className="mt-2 max-w-lg text-sm text-[var(--color-paper)]/80">
              ส่งขนาดหน้าต่างคร่าวๆ และห้องที่จะติดตั้งเข้ามาทาง LINE หรือแบบฟอร์ม เราช่วยแนะนำรุ่นและประเมินงบให้ก่อนนัดวัดหน้างาน
            </p>
          </div>
          <ButtonLink
            href="/contact"
            variant="outline"
            className="border-[var(--color-paper)] text-[var(--color-paper)] hover:bg-[var(--color-paper)] hover:text-[var(--color-ink)]"
          >
            ติดต่อเรา
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
