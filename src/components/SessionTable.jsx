import { Link } from 'react-router-dom';
import { PASS_LINE } from '../data/mock.js';
import { fmtDate, fmtDuration } from '../data/store.js';
import { ResultChip } from './RubricBars.jsx';
import { IconChevron } from './Icons.jsx';

// ตารางรอบการเล่น (ฝั่งผู้ดูแล) · selected/onSelect = มีช่องเลือกสำหรับลบ
export default function SessionTable({ rows, selected, onSelect, compact = false }) {
  const selectable = Boolean(onSelect);
  const allOn = selectable && rows.length > 0 && rows.every((r) => selected.includes(r.id));

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {selectable && (
              <th scope="col" className="check-col">
                <input
                  type="checkbox"
                  aria-label="เลือกทั้งหมด"
                  checked={allOn}
                  onChange={() => onSelect(allOn ? [] : rows.map((r) => r.id))}
                />
              </th>
            )}
            <th scope="col">ผู้เล่น</th>
            {!compact && <th scope="col">เมนู</th>}
            <th scope="col">โหมด</th>
            <th scope="col" className="right">คะแนน</th>
            <th scope="col">ผล</th>
            <th scope="col" className="right">เวลา</th>
            <th scope="col" className="right">ส่งผลเมื่อ</th>
            <th scope="col"><span className="sr-only">ดูรายละเอียด</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => {
            const on = selectable && selected.includes(s.id);
            return (
              <tr key={s.id} className={on ? 'row-selected' : ''}>
                {selectable && (
                  <td className="check-col">
                    <input
                      type="checkbox"
                      aria-label={`เลือก ${s.player} ${s.id}`}
                      checked={on}
                      onChange={() => onSelect(on ? selected.filter((x) => x !== s.id) : [...selected, s.id])}
                    />
                  </td>
                )}
                <td className="strong">{s.player}</td>
                {!compact && <td>{s.menu}</td>}
                <td className="muted">{s.mode}</td>
                <td className={'score-num right' + (s.score < PASS_LINE ? ' low' : '')}>{s.score}</td>
                <td><ResultChip result={s.result} /></td>
                <td className="mono muted right">{fmtDuration(s.sec)}</td>
                <td className="mono muted right nowrap">{fmtDate(s.at)}</td>
                <td className="right">
                  <Link className="row-link" to={`/admin/sessions/${s.id}`} aria-label={`ดูรายละเอียด ${s.player} ${s.id}`}>
                    <IconChevron size={16} />
                  </Link>
                </td>
              </tr>
            );
          })}
          {rows.length === 0 && (
            <tr>
              <td colSpan={9} className="muted center empty-row">ไม่มีรอบการเล่นตามตัวกรองนี้</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
