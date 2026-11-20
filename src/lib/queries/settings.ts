import { createClient } from "@/lib/supabase/server";
import type { SiteSettingRow } from "@/types/database";
import type { SiteSettings } from "@/types/domain";

/**
 * Baseline copy. The DB overrides any key present in `site_settings`, but the
 * site always has readable text even when the row is missing or the backend
 * is unreachable.
 */
export const DEFAULT_SETTINGS: SiteSettings = {
  brand_name: "ม่านสตูดิโอ ดีไซน์",
  brand_short: "ม่านสตูดิโอ",
  brand_tagline: "ม่านม้วน ม่านซีบร้า และมู่ลี่ สั่งผลิตตามขนาด พร้อมทีมติดตั้ง",
  hero_title: "ม่านม้วนและมู่ลี่ ที่เลือกให้พอดีกับบ้านคุณ",
  hero_subtitle:
    "ม่านม้วน ม่านซีบร้า มู่ลี่ไม้ และมู่ลี่อลูมิเนียม สั่งผลิตตามขนาดหน้าต่างจริง สำหรับบ้าน คอนโด และสำนักงาน — วัดหน้างานฟรีในกรุงเทพฯ และปริมณฑล ผลิตเสร็จภายใน 7–14 วันทำการ",
  about_body: [
    "ม่านสตูดิโอ ดีไซน์ เริ่มจากทีมช่างติดตั้งม่านเล็กๆ ย่านลาดพร้าวเมื่อปี 2560 ก่อนเปิดโชว์รูมที่ซอยลาดพร้าว 101 เพื่อให้ลูกค้าได้จับเนื้อผ้า ลองดึงกลไก และเทียบระดับการกันแสงของจริงก่อนตัดสินใจ",
    "เราทำเฉพาะม่านม้วน ม่านซีบร้า มู่ลี่ไม้ มู่ลี่อลูมิเนียม และมุ้งม้วนกันแมลง ทุกชุดสั่งผลิตตามขนาดที่ทีมวัดจากหน้างานจริง ไม่ใช้ไซซ์สำเร็จรูป จึงติดตั้งได้พอดีวงกบและเก็บงานเรียบร้อย",
    "งานส่วนใหญ่ของเราคือคอนโดและบ้านในกรุงเทพฯ–ปริมณฑล รวมถึงสำนักงาน คลินิก และร้านกาแฟ ที่ต้องการคุมแสงและความร้อนโดยยังดูโปร่งสบาย",
  ].join("\n\n"),
  phone: "086-417-2593",
  email: "hello@maanstudiodesign.co.th",
  address: "โชว์รูม 54/7 ซอยลาดพร้าว 101 แยก 22 แขวงคลองจั่น เขตบางกะปิ กรุงเทพฯ 10240",
  line_id: "@maanstudio",
  facebook_url: "",
  instagram_url: "",
  business_hours: "โชว์รูมเปิด จันทร์–เสาร์ 09:00–18:00 น. · วันอาทิตย์รับนัดวัดหน้างานล่วงหน้า",
  service_area:
    "กรุงเทพฯ นนทบุรี ปทุมธานี และสมุทรปราการ (วัดหน้างานฟรี) · ต่างจังหวัดรับงานโครงการ คิดค่าเดินทางตามระยะทาง",
  map_query: "ซอยลาดพร้าว 101 บางกะปิ กรุงเทพมหานคร",
  demo_notice: "เว็บไซต์ตัวอย่างผลงาน — ข้อมูลธุรกิจเป็นข้อมูลสมมติ",
};

export async function getSettings(): Promise<SiteSettings> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("site_settings")
      .select("key, value");

    if (error) throw error;

    const merged: SiteSettings = { ...DEFAULT_SETTINGS };
    for (const row of (data ?? []) as Pick<SiteSettingRow, "key" | "value">[]) {
      if (row.value?.trim()) merged[row.key] = row.value;
    }
    return merged;
  } catch (err) {
    console.warn("[settings] falling back to defaults:", (err as Error).message);
    return { ...DEFAULT_SETTINGS };
  }
}

/** Full rows including timestamps — used by the admin editor. */
export async function getSettingRows(): Promise<SiteSettingRow[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .order("key");

  if (error) throw error;
  return (data ?? []) as SiteSettingRow[];
}
