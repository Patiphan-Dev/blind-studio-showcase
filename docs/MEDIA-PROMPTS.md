# ภาพประกอบเว็บ — id และ prompt

ภาพทั้งหมดสร้างที่ Google Flow (แนวพรีเมียม ภาพถ่ายตกแต่งภายใน) แล้ววางไฟล์ตามชื่อ id

## ระบบอ่านภาพอย่างไร

ลำดับที่เว็บเลือกภาพในแต่ละช่อง (โค้ด: `src/lib/media.ts`)

1. **URL ในฐานข้อมูล**: `products.cover_image` / `projects.cover_image` (+ `gallery` สำหรับภาพเพิ่มเติม) แก้ได้จาก /admin
2. **ไฟล์ static**: `public/media/<id>.webp` (รองรับ .avif .jpg .png ด้วย ถ้ามีหลายนามสกุล .webp ชนะ)
3. ถ้าไม่มีทั้งสองแบบ จะใช้กราฟิกวาด `<BlindGraphic>` แบบเดิม

ไฟล์ใน `public/media/` ถูกสแกนตอน build (`npm run media` ซึ่ง `npm run dev` / `npm run build` เรียกให้อัตโนมัติ)
แล้วเขียนเป็น `src/lib/media-manifest.json` เพราะบน Cloudflare Workers ตรวจไฟล์ตอน request ไม่ได้
**วางไฟล์ใหม่แล้วต้อง build + deploy ใหม่** ภาพจึงจะขึ้น

สินค้าไม่มีภาพเฉพาะรุ่นก็ได้ ระบบจะใช้ภาพหมวด `cat-<slug>` ให้ ถ้าอยากได้ภาพเฉพาะรุ่นให้วาง `product-<slug ของสินค้า>.webp`

## สเปกไฟล์

- อัตราส่วน 16:9 ขนาด 1920×1080 (hero 2400×1350) ไฟล์ .webp คุณภาพราว 80 ขนาดไม่เกิน ~350 KB ต่อภาพ
- การ์ดบนเว็บครอปเป็น 4:3 และ 16:10 แบบ `object-cover` ให้วางจุดสนใจไว้กลางภาพ
- ห้ามมีโลโก้ ตัวหนังสือ ชื่อแบรนด์ ห้ามมีใบหน้าคน และห้ามมีเด็ก

## รายการภาพ (14 ภาพ)

| id | ใช้ที่ไหน | prompt (อังกฤษ, 16:9) |
| --- | --- | --- |
| `hero-home` | หน้าแรก hero | Premium interior photography, 16:9. A bright modern Bangkok condominium living room at golden hour, floor-to-ceiling windows fitted with light-grey zebra (dual-layer) roller blinds half lowered, soft striped light falling across a linen sofa, oak floor and a low travertine coffee table, city skyline softly blurred outside, calm warm neutral palette, shallow depth of field, editorial magazine style. No people, no logos, no text, no brand names. |
| `about-showroom` | หน้าเกี่ยวกับเรา | Premium interior photography, 16:9. A small minimalist window-treatment showroom, a wall of fabric roller blind samples in white, cream, grey and charcoal hanging from slim aluminium headrails, a wooden display of venetian blind slats in walnut and natural oak tones, a large oak worktable with fabric swatch books and a tape measure, soft daylight, clean Swiss-style composition. No people, no logos, no text, no brand names. |
| `cat-roller-blind` | หมวดม่านม้วน (ซันสกรีน) + สินค้า Eco 5% / Office 3% | Premium interior photography, 16:9. A modern home office with a large window fitted with a cream sunscreen roller blind lowered two-thirds, light gently filtered through the 5% openness fabric with the outdoor greenery faintly visible, a white desk with a monitor and a ceramic lamp, neat cable-free styling, soft natural light. No people, no logos, no text, no brand names. |
| `cat-dimout-blind` | หมวดม่านม้วนกันแสง Blackout + สินค้า Quiet Room | Premium interior photography, 16:9. A serene master bedroom in early morning, a charcoal blackout roller blind fully lowered outside the window frame with only a thin line of daylight at the edges, a low upholstered bed with crisp white and sand-coloured linen, a warm bedside lamp glowing, deep calm mood, rich shadows. No people, no logos, no text, no brand names. |
| `cat-zebra-blind` | หมวดม่านซีบร้า + สินค้า Soft Line / Bedroom Dark | Premium interior photography, close-up 16:9. Detail of a soft beige zebra (dual-layer) roller blind with alternating sheer and opaque horizontal bands, sunlight passing through the sheer stripes, a slim white aluminium cassette headrail at the top, a potted olive tree beside the window, warm afternoon light, crisp fabric texture. No people, no logos, no text, no brand names. |
| `cat-wood-blind` | หมวดมู่ลี่ไม้ + สินค้าบาสวูด / โฟมวูด | Premium interior photography, 16:9. A cosy reading corner with a walnut-tone 50 mm basswood venetian blind, slats tilted to cast warm striped shadows across a rattan armchair and a wooden side table with a cup of coffee, cream walls, tropical plant, late afternoon Thai sunlight. No people, no logos, no text, no brand names. |
| `cat-aluminium-blind` | หมวดมู่ลี่อลูมิเนียม + สินค้าใบ 25 มม. | Premium interior photography, 16:9. A clean modern kitchen with white quartz counters and a window above the sink fitted with a matte white 25 mm aluminium venetian blind, slats half tilted letting in soft light, stainless tap, a small herb pot on the sill, bright hygienic airy feel. No people, no logos, no text, no brand names. |
| `cat-roller-screen` | หมวดมุ้งม้วนกันแมลง + สินค้ามุ้งม้วน | Premium interior photography, 16:9. A sliding glass door opening onto a lush Thai garden terrace, a fine charcoal fibreglass retractable insect screen half drawn across the opening in a slim black aluminium frame, view of green plants and a wooden deck beyond, evening light, fresh and airy. No people, no logos, no text, no brand names. |
| `project-condo-thonglor-livingroom` | ผลงาน: คอนโดทองหล่อ | Premium interior photography, 16:9. A high-floor Bangkok condominium living room with a long west-facing glass wall, three light-grey zebra roller blinds recessed into a ceiling pocket, partially lowered, sunset city view softly visible, sleek grey sofa and brass floor lamp, refined luxurious mood. No people, no logos, no text, no brand names. |
| `project-house-nonthaburi-bedroom` | ผลงาน: บ้านเดี่ยวปากเกร็ด | Premium interior photography, 16:9. A spacious bedroom in a detached suburban Thai house, a cream blackout roller blind fitted inside the window frame with slim aluminium side channels sealing the edges, room dim and restful at midday, a wooden bed with white linen, a small reading light on. No people, no logos, no text, no brand names. |
| `project-office-rama9-workspace` | ผลงาน: สำนักงานพระราม 9 | Premium interior photography, wide 16:9. An open-plan creative agency office with a long glass façade fitted with a continuous row of charcoal sunscreen roller blinds all lowered to the same level, rows of light-oak desks with monitors, reduced glare, city towers faintly visible through the fabric, professional calm atmosphere. No people, no logos, no text, no brand names. |
| `project-cafe-chiangmai-frontshop` | ผลงาน: คาเฟ่นิมมาน เชียงใหม่ | Premium interior photography, 16:9. A warm minimalist café seating area beside large windows with walnut-tone wooden venetian blinds, slats angled to create striped sunlight across small round tables and rattan chairs, a ceramic cup and pastry on a table, green garden outside, Chiang Mai afternoon mood. No people, no logos, no text, no brand names. |
| `project-townhouse-bangna-livingroom` | ผลงาน: ทาวน์โฮมบางนา | Premium interior photography, 16:9. A bright living room on the ground floor of a new three-storey townhouse, a cream zebra roller blind over a wide window, light airy feel, light wood floor, a modular sofa and indoor plants, staircase partially visible, clean contemporary styling. No people, no logos, no text, no brand names. |
| `project-clinic-ari-treatment` | ผลงาน: คลินิกทันตกรรมอารีย์ | Premium interior photography, 16:9. A modern dental treatment room with a white dental chair and equipment, a window fitted with a white 25 mm aluminium venetian blind tilted for privacy while letting in soft daylight, spotless hygienic white and pale sage palette, calm and professional. No people, no logos, no text, no brand names. |

## ภาพเพิ่มเติม (ถ้าต้องการ)

- ภาพเฉพาะรุ่นสินค้า: `product-<slug>.webp` เช่น `product-wood-faux-kitchen.webp` (ใช้ prompt หมวดเดียวกันแล้วเปลี่ยนสี/ห้อง)
- ภาพหลายมุมของผลงาน: อัปโหลดไปที่ storage แล้วใส่ URL ในช่อง "ลิงก์รูปภาพเพิ่มเติม" ของผลงานใน /admin (บรรทัดละ 1 URL ใช้ได้เฉพาะ `https://` หรือ path ที่ขึ้นต้นด้วย `/`)
