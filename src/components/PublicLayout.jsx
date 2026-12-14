import { Link, NavLink, Outlet } from 'react-router-dom';
import { Brand } from './Logo.jsx';

// โครงหน้าฝั่งผู้เล่น ไม่ต้องล็อกอิน
export default function PublicLayout() {
  return (
    <div className="public">
      <header className="topbar">
        <Link to="/" className="brand-link"><Brand /></Link>
        <nav className="top-links" aria-label="เมนูผู้เล่น">
          <NavLink to="/" end>เข้าเล่น</NavLink>
          <NavLink to="/leaderboard">อันดับ</NavLink>
          <NavLink to="/me">คะแนนของฉัน</NavLink>
        </nav>
        <Link to="/login" className="top-staff">สำหรับผู้ดูแล</Link>
      </header>
      <main className="public-main">
        <Outlet />
      </main>
    </div>
  );
}
