import { useState } from 'react';
import { staff } from '../data/mock.js';
import { fmtDate } from '../data/store.js';
import { IconPlus } from '../components/Icons.jsx';
import InviteDialog from '../components/InviteDialog.jsx';

// บัญชีผู้ดูแล — อาจารย์และแอดมินใช้สิทธิ์เดียวกัน ผู้เล่นไม่มีบัญชี
export default function Users() {
  const [list, setList] = useState(staff);
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="page-head">
        <div className="title-block">
          <h1>บัญชีผู้ดูแล</h1>
          <p className="muted">อาจารย์และแอดมินล็อกอินด้วยอีเมล ใช้สิทธิ์เดียวกันทุกอย่าง ผู้เล่นไม่ต้องมีบัญชี</p>
        </div>
        <button type="button" className="btn" onClick={() => setOpen(true)}><IconPlus size={16} />เชิญผู้ดูแล</button>
      </header>

      <section className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">ชื่อ</th>
                <th scope="col">อีเมล</th>
                <th scope="col">สถานะ</th>
                <th scope="col" className="right">เข้าใช้ล่าสุด</th>
              </tr>
            </thead>
            <tbody>
              {list.map((u) => (
                <tr key={u.email}>
                  <td className="strong">{u.name}</td>
                  <td className="mono muted">{u.email}</td>
                  <td>
                    <span className={'result' + (u.pending ? ' warn' : ' good')}><span className="result-dot" aria-hidden="true" />{u.status}</span>
                  </td>
                  <td className="mono muted right nowrap">{u.lastSeen ? fmtDate(u.lastSeen) : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card perms">
        <h2>ผู้ดูแลทำอะไรได้บ้าง</h2>
        <ul className="check-list">
          <li>ดูคะแนนผู้เล่นทุกคน ค้นหาชื่อ กรองตามวันที่หรือเมนู</li>
          <li>ดูรายละเอียดรายคน ทั้งขั้นตอนที่ทำ (Action Log) และคำประเมินจาก AI</li>
          <li>เพิ่มหรือแก้ไขเมนู ปรับน้ำหนัก Rubric</li>
          <li>ส่งออก Excel และลบข้อมูลที่ไม่เหมาะสม</li>
          <li>เชิญผู้ดูแลคนอื่นทางอีเมล</li>
        </ul>
      </section>

      <InviteDialog
        open={open}
        onClose={() => setOpen(false)}
        existingEmails={list.map((u) => u.email.toLowerCase())}
        onInvite={(inv) => setList((l) => [...l, { ...inv, status: 'รอตอบรับคำเชิญ', pending: true }])}
      />
    </>
  );
}
