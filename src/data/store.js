import { useSyncExternalStore } from 'react';
import { sessions as seed, menus as seedMenus } from './mock.js';

// ที่เก็บข้อมูลในหน้าเว็บ (จำลอง) — ลบรอบการเล่นหรือเพิ่มเมนูแล้วทุกหน้าเห็นตรงกัน
// เมื่อต่อ Supabase ให้ฟังก์ชันเหล่านี้เรียก API แทน
let state = { sessions: seed, menus: seedMenus };
const listeners = new Set();
const set = (next) => {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
};

export const useStore = () =>
  useSyncExternalStore((l) => (listeners.add(l), () => listeners.delete(l)), () => state);

export const deleteSessions = (ids) => set({ sessions: state.sessions.filter((s) => !ids.includes(s.id)) });
export const deletePlayer = (name) => set({ sessions: state.sessions.filter((s) => s.player !== name) });
export const addMenu = (name) => {
  const id = `draft_${Date.now()}`;
  set({ menus: [...state.menus, { id, name, meta: 'รอยืนยันสูตรกับอาจารย์', status: 'ฉบับร่าง', missionId: '—' }] });
  return id;
};

// ---------- คำนวณ ----------

// อันดับต่อเมนู: นับเฉพาะ Challenge ใช้คะแนนดีที่สุดของแต่ละคน ถ้าเท่ากันคนที่ใช้เวลาน้อยกว่าอยู่สูงกว่า
export function rankPlayers(sessions, menuId) {
  const best = new Map();
  for (const s of sessions) {
    if (s.menuId !== menuId || s.mode !== 'Challenge') continue;
    const cur = best.get(s.player);
    const rounds = (cur?.rounds ?? 0) + 1;
    if (!cur || s.score > cur.best || (s.score === cur.best && s.sec < cur.sec)) {
      best.set(s.player, { player: s.player, best: s.score, sec: s.sec, rounds });
    } else {
      cur.rounds = rounds;
    }
  }
  return [...best.values()]
    .sort((a, b) => b.best - a.best || a.sec - b.sec)
    .map((p, i) => ({ ...p, rank: i + 1 }));
}

// ---------- รูปแบบตัวเลขและวันที่ ----------

export const fmtDuration = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

const TH_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
export const fmtDate = (iso) => {
  const [d, t] = iso.split('T');
  const [, m, day] = d.split('-').map(Number);
  return `${day} ${TH_MONTHS[m - 1]} ${t}`;
};

// ส่งออกเป็น CSV ที่ Excel เปิดได้ (มี BOM ให้ภาษาไทยไม่เพี้ยน)
export function downloadCsv(filename, header, rows) {
  const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const body = [header, ...rows].map((r) => r.map(esc).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['﻿' + body], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
