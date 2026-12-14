import { useState } from 'react';
import { deleteSessions, downloadCsv, fmtDate, fmtDuration, useStore } from '../data/store.js';
import SessionTable from '../components/SessionTable.jsx';
import { IconDownload, IconSearch, IconTrash } from '../components/Icons.jsx';

export default function Sessions() {
  const { sessions, menus } = useStore();
  const [q, setQ] = useState('');
  const [menu, setMenu] = useState('all');
  const [mode, setMode] = useState('all');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [selected, setSelected] = useState([]);

  const query = q.trim().toLowerCase();
  const rows = sessions.filter((s) => {
    const day = s.at.slice(0, 10);
    return (
      (menu === 'all' || s.menuId === menu) &&
      (mode === 'all' || s.mode === mode) &&
      (!from || day >= from) &&
      (!to || day <= to) &&
      (!query || s.player.toLowerCase().includes(query) || s.id.includes(query))
    );
  });
  const picked = selected.filter((id) => rows.some((r) => r.id === id));

  const exportCsv = () =>
    downloadCsv(
      `cookverse-sessions-${new Date().toISOString().slice(0, 10)}.csv`,
      ['รหัสรอบ', 'ผู้เล่น', 'เมนู', 'โหมด', 'คะแนน', 'ผล', 'เวลา (นาที)', 'คำใบ้', 'ส่งผลเมื่อ'],
      rows.map((s) => [s.id, s.player, s.menu, s.mode, s.score, s.result, fmtDuration(s.sec), s.hints, fmtDate(s.at)])
    );

  const remove = () => {
    if (window.confirm(`ลบ ${picked.length} รอบที่เลือก? ใช้กับข้อมูลที่ไม่เหมาะสมหรือทดสอบ ลบแล้วกู้คืนไม่ได้`)) {
      deleteSessions(picked);
      setSelected([]);
    }
  };

  return (
    <>
      <header className="page-head">
        <div className="title-block">
          <div className="title-row">
            <h1>รอบการเล่น</h1>
            <span className="tag">ข้อมูลตัวอย่าง</span>
          </div>
          <p className="muted">ทุกรอบที่ส่งเข้ามาจากแว่น เรียงจากล่าสุด</p>
        </div>
        <button type="button" className="btn secondary" onClick={exportCsv} disabled={rows.length === 0}>
          <IconDownload size={16} />ส่งออก Excel
        </button>
      </header>

      <section className="filter-bar" aria-label="ตัวกรอง">
        <label className="field grow">
          <span className="sr-only">ค้นหา</span>
          <span className="input-icon">
            <IconSearch size={16} />
            <input type="search" placeholder="ค้นหาชื่อผู้เล่นหรือรหัสรอบ" value={q} onChange={(e) => setQ(e.target.value)} />
          </span>
        </label>
        <label className="field">
          <span className="sr-only">เมนู</span>
          <select value={menu} onChange={(e) => setMenu(e.target.value)}>
            <option value="all">ทุกเมนู</option>
            {menus.filter((m) => m.code).map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </label>
        <label className="field">
          <span className="sr-only">โหมด</span>
          <select value={mode} onChange={(e) => setMode(e.target.value)}>
            <option value="all">ทุกโหมด</option>
            <option value="Training">Training</option>
            <option value="Challenge">Challenge</option>
          </select>
        </label>
        <div className="date-range">
          <label className="field">
            <span className="sr-only">ตั้งแต่วันที่</span>
            <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
          </label>
          <span className="muted" aria-hidden="true">–</span>
          <label className="field">
            <span className="sr-only">ถึงวันที่</span>
            <input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
          </label>
        </div>
      </section>

      <div className="card">
        <div className="card-head table-head">
          <span className="small muted">{picked.length ? `เลือก ${picked.length} รอบ` : `${rows.length} รอบ`}</span>
          {picked.length > 0 && (
            <button type="button" className="btn danger small-btn" onClick={remove}>
              <IconTrash size={16} />ลบที่เลือก
            </button>
          )}
        </div>
        <SessionTable rows={rows} selected={picked} onSelect={setSelected} />
      </div>
    </>
  );
}
