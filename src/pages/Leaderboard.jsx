import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PASS_LINE } from '../data/mock.js';
import { deletePlayer, fmtDuration, rankPlayers, useStore } from '../data/store.js';
import { IconTrash } from '../components/Icons.jsx';

// ลำดับการวางบนแท่น: 2 1 3 (อันดับ 1 อยู่ตรงกลาง)
const PODIUM_ORDER = [1, 0, 2];

// ตารางอันดับต่อเมนู ใช้ทั้งฝั่งผู้เล่น และฝั่งผู้ดูแล (staff = ลบชื่อที่ไม่เหมาะสมได้)
export default function Leaderboard({ staff = false }) {
  const { sessions, menus } = useStore();
  const gameMenus = menus.filter((m) => m.code);
  const [menuId, setMenuId] = useState(gameMenus[0]?.id);
  const menu = gameMenus.find((m) => m.id === menuId);
  const ranked = rankPlayers(sessions, menuId);
  const podium = PODIUM_ORDER.map((i) => ranked[i]).filter(Boolean);
  const rest = ranked.slice(3);

  const remove = (name) => {
    if (window.confirm(`ลบทุกรอบของ “${name}” ออกจากระบบ? ใช้กับชื่อที่ไม่เหมาะสม`)) deletePlayer(name);
  };

  return (
    <div className={staff ? '' : 'narrow'}>
      <header className="page-head">
        <div className="title-block">
          <h1>ตารางอันดับ</h1>
          <p className="muted">นับเฉพาะโหมด Challenge ใช้คะแนนที่ดีที่สุดของแต่ละคน ถ้าเท่ากัน คนที่ใช้เวลาน้อยกว่าอยู่สูงกว่า</p>
        </div>
      </header>

      <div className="tabs" role="tablist" aria-label="เลือกเมนู">
        {gameMenus.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={m.id === menuId}
            className={'tab' + (m.id === menuId ? ' active' : '')}
            onClick={() => setMenuId(m.id)}
          >
            {m.name}
          </button>
        ))}
      </div>

      {ranked.length === 0 ? (
        <div className="card empty">
          <h2>ยังไม่มีอันดับของ{menu?.name}</h2>
          <p className="muted">{menu?.live ? 'ยังไม่มีใครเล่น Challenge เมนูนี้' : 'เมนูนี้กำลังทำในเกม เปิดให้เล่นเร็วๆ นี้'}</p>
        </div>
      ) : (
        <section className="board card">
          <ol className="podium" aria-label="3 อันดับแรก">
            {podium.map((p) => (
              <li key={p.player} className={`podium-col rank-${p.rank}`}>
                <div className="podium-person">
                  <div className="podium-name">{p.player}</div>
                  <div className="podium-score">{p.best}</div>
                  <div className="podium-time mono">{fmtDuration(p.sec)} นาที</div>
                </div>
                <div className="podium-step">
                  <span className="podium-rank"><span className="sr-only">อันดับ </span>{p.rank}</span>
                </div>
              </li>
            ))}
          </ol>

          {rest.length > 0 && (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col" className="rank-col">อันดับ</th>
                    <th scope="col">ผู้เล่น</th>
                    <th scope="col" className="right">คะแนนดีที่สุด</th>
                    <th scope="col" className="right">เวลา</th>
                    <th scope="col" className="right">จำนวนรอบ</th>
                    {staff && <th scope="col"><span className="sr-only">จัดการ</span></th>}
                  </tr>
                </thead>
                <tbody>
                  {rest.map((p) => (
                    <tr key={p.player}>
                      <td className="mono muted">{p.rank}</td>
                      <td className="strong">{staff ? p.player : <Link to={`/me?name=${encodeURIComponent(p.player)}`}>{p.player}</Link>}</td>
                      <td className={'score-num right' + (p.best < PASS_LINE ? ' low' : '')}>{p.best}</td>
                      <td className="mono muted right">{fmtDuration(p.sec)}</td>
                      <td className="mono muted right">{p.rounds}</td>
                      {staff && (
                        <td className="right">
                          <button type="button" className="icon-btn danger" aria-label={`ลบ ${p.player}`} title="ลบชื่อนี้" onClick={() => remove(p.player)}>
                            <IconTrash size={16} />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {staff && podium.length > 0 && (
            <p className="small muted board-note">
              ลบชื่อใน 3 อันดับแรกได้ที่หน้า <Link to="/admin/sessions">รอบการเล่น</Link>
            </p>
          )}
        </section>
      )}
    </div>
  );
}
