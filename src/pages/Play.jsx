import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GAME_URL } from '../data/mock.js';
import { useStore } from '../data/store.js';
import { IconHeadset } from '../components/Icons.jsx';
import auntKitchen from '../assets/aunt-saeng-kitchen.jpg';

const NAME_KEY = 'cookverse.name'; // ใช้ key เดียวกับ launch.html ในเกม

const modes = [
  { id: 'Training', name: 'Training · ฝึก', points: ['มีป้ายบอกขั้นต่อไปตลอด', 'ขอคำใบ้ได้ ไม่หักคะแนน', 'เหมาะกับครั้งแรกที่เล่น'] },
  { id: 'Challenge', name: 'Challenge · สอบ', points: ['ไม่บอกลำดับ ต้องจำเอง', 'ขอคำใบ้ได้ แต่หัก 2 คะแนนต่อครั้ง', 'จับเวลา และขึ้นตารางอันดับ'] },
];

const savedName = () => {
  try { return localStorage.getItem(NAME_KEY) || ''; } catch { return ''; }
};

export default function Play() {
  const { menus } = useStore();
  const gameMenus = menus.filter((m) => m.code);
  const [name, setName] = useState(savedName);
  const [menu, setMenu] = useState(gameMenus.find((m) => m.live)?.code ?? '');
  const [mode, setMode] = useState('Training');
  const [error, setError] = useState('');

  const len = [...name.trim()].length;
  const params = new URLSearchParams({ name: name.trim() || 'ชื่อของคุณ', menu, mode });
  const url = `${GAME_URL}?${params}`;

  const submit = (e) => {
    e.preventDefault();
    if (len < 2 || len > 20) return setError('ชื่อต้องยาว 2–20 ตัว เช่น เจน07');
    try { localStorage.setItem(NAME_KEY, name.trim()); } catch { /* ignore */ }
    window.location.href = url;
  };

  return (
    <div className="play">
      <section className="play-copy">
        <div className="eyebrow"><IconHeadset size={16} />เปิดหน้านี้ในเบราว์เซอร์ของแว่น Quest 3</div>
        <h1>เข้าครัวป้าแสง ทำอาหารไทยในโลก VR</h1>
        <p className="lead">ใส่ชื่อ เลือกเมนูและโหมด แล้วกดเข้าเกม ไม่ต้องสมัครสมาชิก เล่นจบแล้วคะแนนจะขึ้นบนเว็บนี้</p>

        <form className="play-form" onSubmit={submit} noValidate>
          <label className="field">
            ชื่อเล่น + ตัวเลข
            <input
              value={name}
              maxLength={20}
              placeholder="เช่น เจน07"
              autoComplete="off"
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
            />
          </label>

          <fieldset className="field">
            <legend>เมนู</legend>
            <div className="choice-row">
              {gameMenus.map((m) => (
                <label key={m.id} className={'choice' + (menu === m.code ? ' selected' : '') + (m.live ? '' : ' disabled')}>
                  <input type="radio" name="menu" value={m.code} checked={menu === m.code} disabled={!m.live} onChange={() => setMenu(m.code)} />
                  <span className="choice-name">{m.name}</span>
                  <span className="choice-sub">{m.live ? 'เล่นได้แล้ว' : 'เร็วๆ นี้'}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="field">
            <legend>โหมด</legend>
            <div className="choice-row two">
              {modes.map((m) => (
                <label key={m.id} className={'choice mode' + (mode === m.id ? ' selected' : '')}>
                  <input type="radio" name="mode" value={m.id} checked={mode === m.id} onChange={() => setMode(m.id)} />
                  <span className="choice-name">{m.name}</span>
                  <ul className="choice-points">
                    {m.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </label>
              ))}
            </div>
          </fieldset>

          {error && <div className="error" role="alert">{error}</div>}
          <div className="play-actions">
            <button type="submit" className="btn big"><IconHeadset />เข้าเกม</button>
            <Link to="/leaderboard" className="btn ghost big">ดูตารางอันดับ</Link>
          </div>
          <div className="url-preview mono" aria-label="ลิงก์ที่จะเปิด">{decodeURIComponent(url)}</div>
        </form>
      </section>

      <figure className="play-scene">
        <img src={auntKitchen} alt="ป้าแสงยิ้มยื่นจานผัดกะเพราไก่ไข่ดาวในครัวไทย" />
        <figcaption>
          <span className="cap-title">ป้าแสงรออยู่ที่ชานบ้าน</span>
          <span className="cap-sub">รับภารกิจ เก็บผักในสวน ล้าง หั่น ผัด แล้วตักใส่จานไปส่ง</span>
        </figcaption>
      </figure>
    </div>
  );
}
