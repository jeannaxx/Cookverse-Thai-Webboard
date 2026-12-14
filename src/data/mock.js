// ข้อมูลตัวอย่าง — ใช้จนกว่าจะต่อ Supabase (players · sessions · action_logs · results · menus · staff)
// ชื่อผู้เล่นเป็นชื่อสมมติทั้งหมด (repo เป็น public ห้ามใส่ข้อมูลนักเรียนจริง)

export const PASS_LINE = 70; // ต่ำกว่านี้ = ควรฝึก/สอนเพิ่ม

// ลิงก์เข้าเกม WebXR: /play/?name=เจน07&menu=krapow&mode=Challenge&limit=15 (ดู LaunchParams.cs ในเกม)
export const GAME_URL = import.meta.env.VITE_GAME_URL || `${import.meta.env.BASE_URL}play/index.html`;

// เมนู: code = รหัสที่ส่งให้เกม · live = เล่นได้ในเกมแล้ว · building = กำลังทำในเกม
export const menus = [
  { id: 'krapow', code: 'krapow', name: 'ผัดกะเพราไก่', meta: 'วัตถุดิบ 8 ชนิด · 8 ขั้น', status: 'เปิดใช้ในเกม', live: true, missionId: 'mission_krapow_chicken_01' },
  { id: 'tomyum', code: 'tomyum', name: 'ต้มยำกุ้งน้ำข้น', meta: 'กำลังทำในเกม', status: 'กำลังทำ', building: true, missionId: 'tom_yum_kung' },
  { id: 'tomkha', code: 'tomkha', name: 'ต้มข่าไก่', meta: 'กำลังทำในเกม', status: 'กำลังทำ', building: true, missionId: 'tom_kha_gai' },
  { id: 'pad_thai', name: 'ผัดไทยกุ้งสด', meta: 'รอยืนยันสูตรกับอาจารย์', status: 'ฉบับร่าง', missionId: '—' },
  { id: 'som_tam_thai', name: 'ส้มตำไทย', meta: 'รอยืนยันสูตรกับอาจารย์', status: 'ฉบับร่าง', missionId: '—' },
  { id: 'kai_jeow', name: 'ข้าวไข่เจียว', meta: 'รอยืนยันสูตรกับอาจารย์', status: 'ฉบับร่าง', missionId: '—' },
  { id: 'massaman_chicken', name: 'แกงมัสมั่นไก่', meta: 'รอยืนยันสูตรกับอาจารย์', status: 'ฉบับร่าง', missionId: '—' },
  { id: 'mango_sticky_rice', name: 'ข้าวเหนียวมะม่วง', meta: 'รอยืนยันสูตรกับอาจารย์', status: 'ฉบับร่าง', missionId: '—' },
];

export const resultOf = (score) =>
  score >= 85 ? 'ผ่านดีมาก' : score >= PASS_LINE ? 'ผ่าน' : score >= 50 ? 'ต้องฝึกเพิ่ม' : 'ไม่ผ่าน';

// รอบการเล่น เรียงจากล่าสุด · sec = เวลาที่ใช้ (วินาที) · at = เวลาที่ส่งผล
const raw = [
  ['s-0118', 'เจน07', 'Challenge', 76, 760, '2026-12-13T19:42', 2],
  ['s-0117', 'ต้นข้าว', 'Training', 92, 555, '2026-12-13T19:10', 0],
  ['s-0116', 'มะปราง', 'Challenge', 41, 902, '2026-12-13T16:25', 3],
  ['s-0115', 'ฟ้าใส22', 'Training', 64, 688, '2026-12-13T15:58', 1],
  ['s-0114', 'เจน07', 'Training', 85, 603, '2026-12-12T20:31', 1],
  ['s-0113', 'พีท_k', 'Challenge', 71, 831, '2026-12-12T18:04', 1],
  ['s-0112', 'ต้นข้าว', 'Challenge', 92, 555, '2026-12-12T17:47', 0],
  ['s-0111', 'ใบเตย', 'Challenge', 85, 642, '2026-12-12T13:15', 0],
  ['s-0110', 'กอล์ฟ12', 'Challenge', 81, 700, '2026-12-11T19:52', 1],
  ['s-0109', 'มิ้นท์', 'Challenge', 78, 688, '2026-12-11T19:20', 1],
  ['s-0108', 'เจน07', 'Challenge', 85, 603, '2026-12-11T14:02', 0],
  ['s-0107', 'น้องเมฆ', 'Challenge', 69, 745, '2026-12-10T20:11', 2],
  ['s-0106', 'ฟ้าใส22', 'Challenge', 64, 688, '2026-12-10T16:40', 2],
  ['s-0105', 'บอส99', 'Challenge', 58, 902, '2026-12-09T19:05', 3],
  ['s-0104', 'มะปราง', 'Training', 55, 840, '2026-12-09T15:30', 2],
  ['s-0103', 'ใบเตย', 'Training', 74, 712, '2026-12-08T19:44', 1],
];

export const sessions = raw.map(([id, player, mode, score, sec, at, hints]) => ({
  id, player, mode, score, sec, at, hints,
  menuId: 'krapow',
  menu: 'ผัดกะเพราไก่',
  result: resultOf(score),
}));

export const overview = {
  rubric: [
    { label: 'วัตถุดิบถูกชนิดและครบ', text: '18.6 / 20', pct: 93 },
    { label: 'การล้างและเตรียม', text: '12.1 / 15', pct: 81 },
    { label: 'ลำดับการปรุง', text: '16.0 / 25', pct: 64 },
    { label: 'ความสุกและการใช้ไฟ', text: '13.8 / 20', pct: 69 },
    { label: 'การเสิร์ฟและจบภารกิจ', text: '8.9 / 10', pct: 89 },
    { label: 'เวลาและการทำซ้ำ', text: '5.2 / 10', pct: 52 },
  ],
  mistakes: [
    { text: 'ใส่ใบกะเพราก่อนไก่สุก', count: 11 },
    { text: 'ไม่ปิดไฟก่อนเสิร์ฟ', count: 7 },
    { text: 'ไม่ล้างผักจากสวน', count: 5 },
    { text: 'ใส่ไก่ก่อนน้ำมัน', count: 3 },
  ],
};

// รายละเอียดตัวอย่าง (ทุกรอบใช้ชุดเดียวกันจนกว่าจะมีข้อมูลจริง)
export const sessionDetail = {
  device: 'Quest 3 · WebXR',
  verdict: 'ไก่สุก ไม่ไหม้ ผ่านเงื่อนไขบังคับ',
  rubric: [
    { label: 'วัตถุดิบถูกชนิดและครบจำนวน', text: '20 / 20', pct: 100, note: 'ครบทุกชนิด ไม่วางของซ้ำ' },
    { label: 'การล้างและเตรียม', text: '15 / 15', pct: 100, note: 'ล้างผัก ไม่ล้างไก่ หั่นครบ' },
    { label: 'ลำดับการปรุง', text: '17 / 25', pct: 68, note: 'ใส่ใบกะเพราก่อนไก่สุก' },
    { label: 'ความสุกและการใช้ไฟ', text: '15 / 20', pct: 75, note: 'ไก่สุก ไม่ไหม้ แต่ไม่ปิดไฟก่อนเสิร์ฟ' },
    { label: 'การเสิร์ฟและจบภารกิจ', text: '7 / 10', pct: 70, note: 'เสิร์ฟขณะเตายังเปิดอยู่' },
    { label: 'เวลาและการทำซ้ำที่ไม่จำเป็น', text: '2 / 10', pct: 20, note: 'ขอคำใบ้ 2 ครั้ง ใช้เวลานานกว่าเกณฑ์' },
  ],
  steps: [
    { name: 'รับภารกิจจากป้าแสง', time: '0:12', ok: true },
    { name: 'เก็บกะเพราและพริกจากสวน', time: '2:05', ok: true },
    { name: 'หยิบไก่จากตู้เย็นและกระเทียม', time: '3:40', ok: true },
    { name: 'ล้างกะเพราและพริก', time: '4:55', ok: true },
    { name: 'หั่นไก่ พริก กระเทียม', time: '6:30', ok: true },
    { name: 'ผัดกะเพราไก่ตามลำดับ', time: '10:48', ok: false },
    { name: 'ตักใส่จาน วางจุดเสิร์ฟ', time: '11:52', ok: false },
    { name: 'กลับไปหาป้าแสง', time: '12:40', ok: true },
  ],
  aunt: {
    message:
      'ทำสำเร็จแล้วจ้า ไก่สุกพอดีและเลือกวัตถุดิบครบ แต่รอบนี้ใส่ใบกะเพราเร็วไปนิด ใบเลยสลดก่อนไก่สุก ลองรอให้ไก่สุกทั่วก่อนแล้วค่อยใส่กะเพราเป็นอย่างสุดท้ายนะ อีกเรื่องคือก่อนตักใส่จานอย่าลืมบิดปิดไฟก่อนจ้ะ',
    tips: ['รอไก่สุกก่อนใส่ใบกะเพรา', 'ปิดเตาก่อนเสิร์ฟทุกครั้ง', 'ลองทำ Challenge โดยไม่ขอคำใบ้'],
  },
  errors: [
    { text: 'ใส่ใบกะเพราก่อนไก่สุก', minus: '−8' },
    { text: 'ไม่ปิดไฟก่อนเสิร์ฟ', minus: '−8' },
    { text: 'ขอคำใบ้ 2 ครั้ง', minus: '−4' },
  ],
  log: [
    { t: '00:12', a: 'MissionAccepted', i: '—', s: 'accept_mission', st: '—', ok: 'yes' },
    { t: '01:20', a: 'IngredientCollected', i: 'ใบกะเพรา', s: 'collect_garden', st: 'Raw → Collected', ok: 'yes' },
    { t: '04:31', a: 'IngredientWashed', i: 'พริก', s: 'wash_ingredients', st: 'Collected → Washed', ok: 'yes' },
    { t: '06:02', a: 'IngredientCut', i: 'เนื้อไก่', s: 'prepare_ingredients', st: 'Collected → Cut', ok: 'yes' },
    { t: '07:15', a: 'HeatChanged', i: '—', s: 'cook_krapow', st: 'ไฟแรง (3)', ok: 'yes' },
    { t: '08:40', a: 'IngredientAddedToPan', i: 'ใบกะเพรา', s: 'cook_krapow', st: 'Washed → AddedToPan', ok: 'no' },
    { t: '09:05', a: 'HintRequested', i: '—', s: 'cook_krapow', st: '—', ok: 'neutral' },
    { t: '11:52', a: 'DishServed', i: '—', s: 'serve_dish', st: 'เตายังเปิด', ok: 'no' },
  ],
};

export const ingredientsByMenu = {
  krapow: [
    { name: 'ใบกะเพรา', id: 'krapow_leaf', qty: '1 กำ', src: 'สวน' },
    { name: 'พริก', id: 'chili', qty: '3 เม็ด', src: 'สวน' },
    { name: 'กระเทียม', id: 'garlic', qty: '3 กลีบ', src: 'ตะกร้าในครัว' },
    { name: 'เนื้อไก่', id: 'chicken', qty: '1 ส่วน', src: 'ตู้เย็น' },
    { name: 'น้ำมัน', id: 'cooking_oil', qty: '1 ส่วน', src: 'ชั้นเครื่องปรุง' },
    { name: 'ซอสหอยนางรม', id: 'oyster_sauce', qty: '1 ส่วน', src: 'ชั้นเครื่องปรุง' },
    { name: 'น้ำปลา', id: 'fish_sauce', qty: '1 ส่วน', src: 'ชั้นเครื่องปรุง' },
    { name: 'น้ำตาล', id: 'sugar', qty: '1 ส่วน', src: 'ชั้นเครื่องปรุง' },
  ],
  tomyum: [
    { name: 'ตะไคร้', id: 'lemongrass', qty: '2 ต้น', src: 'สวน' },
    { name: 'ข่า', id: 'galangal', qty: '5 แว่น', src: 'สวน' },
    { name: 'ใบมะกรูด', id: 'kaffir_lime_leaf', qty: '4 ใบ', src: 'สวน' },
    { name: 'กุ้ง', id: 'shrimp', qty: '6 ตัว', src: 'ตู้เย็น' },
    { name: 'เห็ดฟาง', id: 'straw_mushroom', qty: '1 กำ', src: 'ตะกร้าในครัว' },
    { name: 'น้ำพริกเผา', id: 'nam_prik_pao', qty: '1 ช้อน', src: 'ชั้นเครื่องปรุง' },
    { name: 'นมข้นจืด', id: 'evaporated_milk', qty: '1 ส่วน', src: 'ชั้นเครื่องปรุง' },
    { name: 'มะนาว', id: 'lime', qty: '1 ลูก', src: 'สวน' },
  ],
  tomkha: [
    { name: 'ข่า', id: 'galangal', qty: '8 แว่น', src: 'สวน' },
    { name: 'ตะไคร้', id: 'lemongrass', qty: '2 ต้น', src: 'สวน' },
    { name: 'เนื้อไก่', id: 'chicken', qty: '1 ส่วน', src: 'ตู้เย็น' },
    { name: 'กะทิ', id: 'coconut_milk', qty: '1 ส่วน', src: 'ชั้นเครื่องปรุง' },
    { name: 'เห็ดฟาง', id: 'straw_mushroom', qty: '1 กำ', src: 'ตะกร้าในครัว' },
    { name: 'มะนาว', id: 'lime', qty: '1 ลูก', src: 'สวน' },
  ],
};

export const rubricWeights = [
  { label: 'วัตถุดิบถูกชนิดและครบ', v: 20 },
  { label: 'การล้างและเตรียม', v: 15 },
  { label: 'ลำดับการปรุง', v: 25 },
  { label: 'ความสุกและการใช้ไฟ', v: 20 },
  { label: 'การเสิร์ฟและจบภารกิจ', v: 10 },
  { label: 'เวลาและการทำซ้ำ', v: 10 },
];

// บัญชีผู้ดูแล (อาจารย์และแอดมินใช้สิทธิ์เดียวกัน) — ผู้เล่นไม่มีบัญชี
export const staff = [
  { name: 'อ.มาลัย ศรีสุข', email: 'malai@example.com', status: 'ใช้งาน', lastSeen: '2026-12-13T20:05' },
  { name: 'อ.ปกรณ์ ทองดี', email: 'pakorn@example.com', status: 'ใช้งาน', lastSeen: '2026-12-14T09:12' },
  { name: 'แอดมินห้องแล็บ', email: 'lab.admin@example.com', status: 'ใช้งาน', lastSeen: '2026-12-12T22:40' },
];
