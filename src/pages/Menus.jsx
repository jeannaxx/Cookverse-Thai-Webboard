import { useRef, useState } from 'react';
import { ingredientsByMenu, rubricWeights } from '../data/mock.js';
import { addMenu, useStore } from '../data/store.js';
import { IconPlus } from '../components/Icons.jsx';

export default function Menus() {
  const { menus } = useStore();
  const [picked, setPicked] = useState('krapow');
  const [weights, setWeights] = useState(rubricWeights);
  const [newName, setNewName] = useState('');
  const dialog = useRef(null);

  const current = menus.find((m) => m.id === picked) ?? menus[0];
  const ingredients = ingredientsByMenu[current.id] ?? [];
  const total = weights.reduce((sum, w) => sum + (Number(w.v) || 0), 0);

  const create = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setPicked(addMenu(newName.trim()));
    setNewName('');
    dialog.current.close();
  };

  return (
    <>
      <header className="page-head">
        <div className="title-block">
          <h1>เมนูและ Rubric</h1>
          <p className="muted">เมนูที่เปิดในเกม AI ป้าแสงจะแนะนำได้เฉพาะเมนูที่เปิดใช้ในหน้านี้</p>
        </div>
        <button type="button" className="btn" onClick={() => dialog.current.showModal()}><IconPlus size={16} />เพิ่มเมนู</button>
      </header>

      <section className="menu-grid" aria-label="รายการเมนู">
        {menus.map((m) => (
          <button
            key={m.id}
            type="button"
            className={'menu-card' + (m.id === current.id ? ' selected' : '')}
            aria-pressed={m.id === current.id}
            onClick={() => setPicked(m.id)}
          >
            <span className="name">{m.name}</span>
            <span className="small muted">{m.meta}</span>
            <span className={'result' + (m.live ? ' good' : m.building ? ' warn' : '')}><span className="result-dot" aria-hidden="true" />{m.status}</span>
          </button>
        ))}
      </section>

      <section className="row">
        <div className="col-3">
          <div className="card">
            <div className="card-head">
              <h2>วัตถุดิบ · {current.name}</h2>
              <span className="small muted mono">{current.missionId}</span>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col">ชื่อในเกม</th>
                    <th scope="col">ingredientId</th>
                    <th scope="col">จำนวน</th>
                    <th scope="col">แหล่งที่มา</th>
                  </tr>
                </thead>
                <tbody>
                  {ingredients.map((g) => (
                    <tr key={g.id}>
                      <td className="strong">{g.name}</td>
                      <td className="mono muted">{g.id}</td>
                      <td className="nowrap">{g.qty}</td>
                      <td className="muted">{g.src}</td>
                    </tr>
                  ))}
                  {ingredients.length === 0 && (
                    <tr>
                      <td colSpan={4} className="muted center empty-row">ยังไม่มีวัตถุดิบ รอยืนยันสูตรกับอาจารย์</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-2">
          <div className="card">
            <h2>น้ำหนักคะแนน Rubric</h2>
            <div className="weights">
              {weights.map((w, i) => (
                <label key={w.label} className="weight-row">
                  <span>{w.label}</span>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={w.v}
                    onChange={(e) => setWeights(weights.map((x, j) => (j === i ? { ...x, v: e.target.value } : x)))}
                  />
                </label>
              ))}
            </div>
            <div className={'total' + (total === 100 ? '' : ' off')}>
              <span>รวม</span>
              <span className="mono">{total}{total === 100 ? '' : ' (ต้องเท่ากับ 100)'}</span>
            </div>
            <div className="small muted">ไก่ดิบหรืออาหารไหม้ = ไม่ผ่าน ไม่ว่าคะแนนรวมเท่าไร</div>
          </div>
        </div>
      </section>

      <dialog ref={dialog} className="dialog" aria-labelledby="add-menu-title">
        <form className="dialog-body" onSubmit={create}>
          <div className="title-block">
            <h2 id="add-menu-title">เพิ่มเมนู</h2>
            <p className="muted">เมนูใหม่เริ่มเป็นฉบับร่าง เปิดใช้ในเกมได้เมื่อยืนยันสูตรและทำฉากในเกมแล้ว</p>
          </div>
          <label className="field">
            ชื่อเมนู
            <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="เช่น ต้มจืดเต้าหู้หมูสับ" autoFocus />
          </label>
          <div className="dialog-actions">
            <button type="button" className="btn secondary" onClick={() => dialog.current.close()}>ยกเลิก</button>
            <button type="submit" className="btn" disabled={!newName.trim()}>เพิ่มเป็นฉบับร่าง</button>
          </div>
        </form>
      </dialog>
    </>
  );
}
