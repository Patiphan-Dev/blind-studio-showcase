import type { Metadata } from "next";

import { CategoryFilter } from "@/components/site/category-filter";
import { ProductCard } from "@/components/site/product-card";
import { Reveal } from "@/components/site/reveal";
import { getCategories, getProducts } from "@/lib/queries/catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "สินค้า",
  description: "ม่านม้วน ม่านซีบร้า มู่ลี่ไม้ มู่ลี่อลูมิเนียม และมุ้งม้วนกันแมลง สั่งผลิตตามขนาด พร้อมราคาเริ่มต้นต่อตารางหลา",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts({ categorySlug: cat }),
  ]);

  const activeCategory = categories.find((c) => c.slug === cat);

  return (
    <div className="wrap py-12">
      <header className="border-t border-[var(--color-ink)] pt-5">
        <p className="eyebrow mb-2">สินค้าทั้งหมด</p>
        <h1 className="text-3xl md:text-4xl">
          {activeCategory ? activeCategory.name : "ม่านม้วนและมู่ลี่"}
        </h1>
        <p className="mt-3 max-w-2xl text-[var(--color-ink-soft)]">
          {activeCategory
            ? activeCategory.description
            : "เลือกดูตามหมวดหมู่ ทุกรุ่นสั่งผลิตตามขนาดหน้าต่างจริง ราคาที่แสดงเป็นราคาเริ่มต้นต่อตารางหลา ราคาสุดท้ายยืนยันหลังวัดหน้างาน"}
        </p>
      </header>

      <div className="mt-6">
        <CategoryFilter categories={categories} active={cat} />
      </div>

      {products.length === 0 ? (
        <p className="mt-12 text-[var(--color-ink-soft)]">
          ยังไม่มีสินค้าในหมวดนี้
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={(i % 3) * 70}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
