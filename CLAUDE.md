# Cookverse Thai WebBoard

เว็บของเกม VR Cookverse Thai (สอนทำอาหารไทยกับป้าแสง) มี 2 บทบาทตามสไลด์โครงงาน:

- **ผู้เล่น** (ไม่ต้องมีบัญชี): `/` ใส่ชื่อ เลือกเมนูและโหมด แล้วเข้าเกม · `/leaderboard` ตารางอันดับต่อเมนู · `/me` คะแนนของฉัน
- **ผู้ดูแล** (อาจารย์และแอดมินใช้สิทธิ์เดียวกัน ล็อกอินด้วยอีเมล): `/admin/*` ภาพรวม, รอบการเล่น (ค้นหา กรองวันที่/เมนู ส่งออก Excel ลบข้อมูล), รายละเอียดรายรอบ + คำประเมิน AI, เมนูและ Rubric, บัญชีผู้ดูแล

ไม่มีโหมดผู้เยี่ยมชม และไม่แยกสิทธิ์อาจารย์กับแอดมิน
ตัวเกม Unity อยู่อีก repo: `jeannaxx/Cookverse-Thai` — ห้ามแก้จาก repo นี้

## Stack

- React 18 + Vite 5 + React Router 6, JavaScript (`.jsx`) ไม่ใช้ TypeScript
- CSS ธรรมดาใน `src/styles.css` (สีและขนาดอยู่ใน `:root`) ไม่ใช้ Tailwind · ธีมมืด "ครัว VR ยามค่ำ": พื้นกราไฟต์ สีเน้นส้มเปลวเตาสีเดียว ฟอนต์ IBM Plex Sans Thai และ IBM Plex Mono สำหรับตัวเลข
- Hosting: GitHub Pages (`.github/workflows/deploy.yml`) — build อัตโนมัติเมื่อ push เข้า `main`
- หลังบ้าน (ยังไม่ได้ต่อ): Supabase (PostgreSQL + Auth) และ Supabase Edge Functions สำหรับ `/api/sessions`, `/api/ai/*` (Gemini)
- ไม่ใช้ Netlify (แผนฟรีจำกัดเครดิต)

## คำสั่ง

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # ต้องผ่านก่อน commit ทุกครั้ง
```

## โครงสร้าง

- `src/pages/` หน้าเว็บ · `src/components/` ส่วนประกอบ
- `src/data/mock.js` ข้อมูลตัวอย่างทั้งหมด (จะแทนด้วย Supabase) · `src/data/store.js` ที่เก็บข้อมูลในหน้าเว็บ (ลบ/เพิ่ม) + จัดอันดับ จัดรูปแบบเวลา ส่งออก CSV
- `src/auth.jsx` login แบบจำลอง: อีเมลอะไรก็ได้ = ผู้ดูแล (`role: 'staff'`)
- ลิงก์เข้าเกม: `GAME_URL` ใน `mock.js` (ตั้งได้ด้วย `VITE_GAME_URL`) ต่อด้วย `?name=&menu=krapow|tomyum|tomkha&mode=Training|Challenge` ตาม `LaunchParams.cs` ในเกม
- base path มาจาก `BASE_PATH` ตอน build (`vite.config.js`) และ `BrowserRouter basename={import.meta.env.BASE_URL}` — ห้ามเขียน path `/Cookverse-Thai-Webboard/` ตายตัวในโค้ด

## Branch และการทำงาน (2 คน)

```
dev-jenny ─┐
           ├─ Pull Request → develop ─ Pull Request → main → deploy อัตโนมัติ
dev-aom ───┘
```

- ทำงานใน branch ของตัวเองเท่านั้น (`dev-jenny` หรือ `dev-aom`) ห้าม commit/push ตรงเข้า `develop` หรือ `main`
- ก่อนเริ่มงาน ดึง `develop` เข้า branch ตัวเองก่อน
- ห้าม force push และห้ามลบ branch `main` / `develop`

## กติกา commit และ Pull Request

- **ห้ามใส่ชื่อหรือโลโก้ Claude ในงานที่ commit** — ไม่ใส่ `Co-Authored-By: Claude ...` ในข้อความ commit และไม่ใส่ "Generated with Claude Code" หรือลิงก์ session ใน Pull Request
- ข้อความ commit เป็นภาษาอังกฤษสั้นๆ บอกว่าเปลี่ยนอะไร
- commit หรือ push เมื่อผู้ใช้สั่งเท่านั้น

## ความปลอดภัย

- ห้ามใส่ key ลับในโค้ดหรือ commit (`GEMINI_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`) — เก็บใน Secrets ของ Supabase Edge Functions เท่านั้น
- หน้าเว็บใช้ได้แค่ `VITE_SUPABASE_URL` และ `VITE_SUPABASE_ANON_KEY` (ใน `.env.local` / GitHub Secrets) และทุกตารางต้องเปิด RLS
- repo เป็น public — ห้ามใส่ข้อมูลนักเรียนจริงใน `mock.js`

## เนื้อหา

- UI เป็นภาษาไทย
- เมนูที่เปิดใช้ในเกมตอนนี้มีแค่ ผัดกะเพราไก่ (`mission_krapow_chicken_01`) เมนูอื่นเป็น "ฉบับร่าง" รอยืนยันสูตรกับอาจารย์
- เส้นผ่านคะแนนคือ `PASS_LINE = 70` ใน `mock.js`

## ตัวเกม WebXR ในเว็บ

- เกมที่ build จาก Unity อยู่ที่ `public/play/` (ปุ่ม "เข้าเกม" เปิด `play/index.html?name=&menu=&mode=`)
- build เกมใหม่แล้วรัน `sh scripts/sync-game.sh` (เอา `Builds/WedXr/WedXr*` ล่าสุด) หรือ `sh scripts/sync-game.sh <โฟลเดอร์>` แล้ว commit
- ไฟล์ `.data.unityweb` ต้องเล็กกว่า 100 MB (ลิมิต GitHub) · GitHub Pages ไม่ส่ง header บีบอัด เกมจึงต้อง build แบบ Decompression Fallback (เมนู M1 › Build Web + Zip ตั้งให้แล้ว)
