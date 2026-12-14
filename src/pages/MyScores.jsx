import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { sessionDetail as d } from '../data/mock.js';
import { fmtDate, fmtDuration, rankPlayers, useStore } from '../data/store.js';
import RubricBars, { ResultChip } from '../components/RubricBars.jsx';
import ScoreRing from '../components/ScoreRing.jsx';
import { IconSearch } from '../components/Icons.jsx';

const savedName = () => {
  try { return localStorage.getItem('cookverse.name') || ''; } catch { return ''; }
};

// คะแนนของฉัน — ผู้เล่นพิมพ์ชื่อที่ใช้ตอนเข้าเกม (ไม่ต้องล็อกอิน)
export default function MyScores() {
  const { sessions } = useStore();
  const [params, setParams] = useSearchParams();
  const name = params.get('name') ?? savedName();
  const [q, setQ] = useState(name);

  const mine = name ? sessions.filter((s) => s.player === name) : [];
  const latest = mine[0];
  const board = rankPlayers(sessions, 'krapow');
  const me = board.find((p) => p.player === name);

  return (
    <div className="narrow">
      <header className="page-head">
        <div className="title-block">
          <h1>คะแนนของฉัน</h1>
          <p className="muted">พิมพ์ชื่อเดียวกับที่ใส่ตอนเข้าเกม</p>
        </div>
      </header>

      <form
        className="search-bar"
        onSubmit={(e) => {
          e.preventDefault();
          setParams(q.trim() ? { name: q.trim() } : {});
        }}
      >
        <IconSearch />
        <input aria-label="ชื่อผู้เล่น" placeholder="เช่น เจน07" value={q} onChange={(e) => setQ(e.target.value)} />
        <button type="submit" className="btn">ดูคะแนน</button>
      </form>

      {name && mine.length === 0 && (
        <div className="card empty">
          <h2>ยังไม่พบรอบการเล่นของ “{name}”</h2>
          <p className="muted">ตรวจตัวสะกดให้ตรงกับตอนเข้าเกม หรือ <Link to="/">เข้าเล่นรอบแรก</Link></p>
        </div>
      )}

      {latest && (
        <>
          <section className="stats" aria-label="สรุปของฉัน">
            <div className="stat card">
              <div className="stat-label">คะแนนดีที่สุด</div>
              <div className="value">{Math.max(...mine.map((s) => s.score))}</div>
              <div className="stat-sub">จาก {mine.length} รอบ</div>
            </div>
            <div className="stat card">
              <div className="stat-label">อันดับ Challenge</div>
              <div className="value">{me ? `#${me.rank}` : '—'}</div>
              <div className="stat-sub">{me ? `จาก ${board.length} คน · ผัดกะเพราไก่` : 'ยังไม่เคยเล่น Challenge'}</div>
            </div>
            <div className="stat card">
              <div className="stat-label">เวลาเร็วที่สุด</div>
              <div className="value">{fmtDuration(Math.min(...mine.map((s) => s.sec)))}</div>
              <div className="stat-sub">นาที</div>
            </div>
          </section>

          <section className="row">
            <div className="col-3">
              <div className="card">
                <div className="card-head">
                  <div className="title-block">
                    <h2>รอบล่าสุด · {latest.menu}</h2>
                    <span className="small muted">{latest.mode} · {fmtDate(latest.at)} · ใช้เวลา {fmtDuration(latest.sec)} นาที</span>
                  </div>
                  <ScoreRing score={latest.score} size={88} stroke={7} />
                </div>
                <RubricBars items={d.rubric} withNotes />
              </div>
            </div>
            <div className="col-2">
              <div className="aunt">
                <div className="aunt-head">
                  <div className="aunt-avatar" aria-hidden="true">แ</div>
                  <div>
                    <h2>ป้าแสงฝากบอก</h2>
                    <div className="sub">คำแนะนำหลังจบรอบ</div>
                  </div>
                </div>
                <p className="aunt-quote">{d.aunt.message}</p>
                <ul className="aunt-tips">
                  {d.aunt.tips.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>

              <div className="card">
                <h2>ทุกรอบของฉัน</h2>
                <ul className="plain-list">
                  {mine.map((s) => (
                    <li key={s.id} className="plain-item">
                      <span className="title-block">
                        <span>{s.mode} · {fmtDate(s.at)}</span>
                        <ResultChip result={s.result} />
                      </span>
                      <span className="score-num">{s.score}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
