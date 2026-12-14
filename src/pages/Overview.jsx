import { Link } from 'react-router-dom';
import { overview, PASS_LINE } from '../data/mock.js';
import { useStore } from '../data/store.js';
import RubricBars from '../components/RubricBars.jsx';
import SessionTable from '../components/SessionTable.jsx';

export default function Overview() {
  const { sessions } = useStore();
  const n = sessions.length;
  const players = new Set(sessions.map((s) => s.player)).size;
  const avg = n ? Math.round(sessions.reduce((a, s) => a + s.score, 0) / n) : 0;
  const passRate = n ? Math.round((sessions.filter((s) => s.score >= PASS_LINE).length / n) * 100) : 0;
  const challenge = sessions.filter((s) => s.mode === 'Challenge');
  const hints = challenge.length ? (challenge.reduce((a, s) => a + s.hints, 0) / challenge.length).toFixed(1) : '0';
  const maxMistake = Math.max(...overview.mistakes.map((m) => m.count));

  const kpis = [
    { label: 'รอบการเล่น', value: n, sub: `ผู้เล่น ${players} คน` },
    { label: 'คะแนนเฉลี่ย', value: avg, sub: 'จาก 100 คะแนน' },
    { label: 'อัตราผ่าน', value: `${passRate}%`, sub: `คะแนน ${PASS_LINE} ขึ้นไป` },
    { label: 'คำใบ้ต่อรอบ', value: hints, sub: 'เฉลี่ยในโหมด Challenge' },
  ];

  return (
    <>
      <header className="page-head">
        <div className="title-block">
          <div className="title-row">
            <h1>ภาพรวม</h1>
            <span className="tag">ข้อมูลตัวอย่าง</span>
          </div>
          <p className="muted">ผลจากเกม VR ที่ส่งเข้ามาหลังผู้เล่นเสิร์ฟอาหารให้ป้าแสง · ผัดกะเพราไก่</p>
        </div>
      </header>

      <section className="stats" aria-label="สรุปตัวเลข">
        {kpis.map((k) => (
          <div key={k.label} className="stat card">
            <div className="stat-label">{k.label}</div>
            <div className="value">{k.value}</div>
            <div className="stat-sub">{k.sub}</div>
          </div>
        ))}
      </section>

      <section className="row">
        <div className="col-3">
          <div className="card rubric-card">
            <div className="card-head">
              <div className="title-block">
                <h2>คะแนนเฉลี่ยตาม Rubric</h2>
                <span className="small muted legend"><span className="legend-swatch" aria-hidden="true" />สีส้ม = ต่ำกว่า {PASS_LINE}% ควรสอนเพิ่ม</span>
              </div>
            </div>
            <RubricBars items={overview.rubric} />
          </div>
        </div>
        <div className="col-2">
          <div className="card">
            <h2>ข้อผิดพลาดที่พบบ่อย</h2>
            <ol className="ranked">
              {overview.mistakes.map((m) => (
                <li key={m.text} className="ranked-item">
                  <div className="ranked-line">
                    <span>{m.text}</span>
                    <span className="mono muted nowrap">{m.count} ครั้ง</span>
                  </div>
                  <div className="ranked-bar" aria-hidden="true">
                    <div style={{ width: `${(m.count / maxMistake) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="card-head">
          <h2>รอบการเล่นล่าสุด</h2>
          <Link to="/admin/sessions" className="text-link">ดูทั้งหมด</Link>
        </div>
        <SessionTable rows={sessions.slice(0, 6)} />
      </section>
    </>
  );
}
