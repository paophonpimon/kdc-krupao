# KDC KRUPAO — Digital Classroom

เว็บไซต์ KDC KRUPAO พัฒนาด้วย Vite, React, TypeScript และ React Router โดยคงหน้าแรกตามภาพ mockup และเพิ่มหน้ารองสำหรับเมนูหลัก

## เริ่มใช้งาน

```bash
npm.cmd install
npm.cmd run dev
```

เปิด URL ที่ Vite แสดงในเทอร์มินัล (โดยปกติคือ `http://localhost:5173/`)

## ตรวจสอบ production build

```bash
npm.cmd run build
npm.cmd run preview
```

## เส้นทางเว็บไซต์

- `/` — หน้าแรก
- `/classrooms` — ห้องเรียน
- `/classrooms/:id` — รายละเอียดห้องเรียน
- `/lessons` — บทเรียน
- `/media` — สื่อและกิจกรรม
- `/downloads` — คลังดาวน์โหลด
- `/about` — เกี่ยวกับครู
- `/login` — UI เข้าสู่ระบบ
- `*` — หน้าไม่พบข้อมูล

## โครงสร้างข้อมูล

- `src/data/navigation.ts` — เมนูหลักและเมนูลัด
- `src/data/classrooms.ts` — ห้องเรียนและรายละเอียดตัวอย่าง
- `src/data/lessons.ts` — บทเรียนตัวอย่าง
- `src/data/media.ts` — สื่อและกิจกรรมตัวอย่าง
- `src/data/downloads.ts` — รายการดาวน์โหลดตัวอย่าง

ข้อมูลทั้งหมดในรอบนี้เป็นข้อมูลตัวอย่างฝั่งหน้าเว็บ ยังไม่ได้เชื่อมฐานข้อมูล ระบบสมาชิก หรือไฟล์ดาวน์โหลดจริง ไอคอน รูปครู และภาพปกยังเป็น placeholder ตามขอบเขตงาน
