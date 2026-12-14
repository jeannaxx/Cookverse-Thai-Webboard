import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth.jsx';
import { Brand } from './Logo.jsx';
import { IconLogout, IconMenus, IconOverview, IconSessions, IconTrophy, IconUsers } from './Icons.jsx';

const groups = [
  {
    label: 'ผลการเล่น',
    links: [
      { to: '/admin', label: 'ภาพรวม', end: true, icon: IconOverview },
      { to: '/admin/sessions', label: 'รอบการเล่น', icon: IconSessions },
      { to: '/admin/leaderboard', label: 'อันดับผู้เล่น', icon: IconTrophy },
    ],
  },
  {
    label: 'จัดการ',
    links: [
      { to: '/admin/menus', label: 'เมนูและ Rubric', icon: IconMenus },
      { to: '/admin/users', label: 'บัญชีผู้ดูแล', icon: IconUsers },
    ],
  },
];

// โครงหน้าฝั่งผู้ดูแล (อาจารย์ / แอดมิน)
export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const signOut = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="shell">
      <nav className="sidebar" aria-label="เมนูผู้ดูแล">
        <NavLink to="/admin" className="brand-link"><Brand sub="WebBoard ผู้ดูแล" /></NavLink>

        {groups.map((g) => (
          <div key={g.label} className="nav-group">
            <div className="nav-label">{g.label}</div>
            {g.links.map(({ to, label, end, icon: I }) => (
              <NavLink key={to} to={to} end={end} className="nav-link">
                <I />
                {label}
              </NavLink>
            ))}
          </div>
        ))}

        <a className="nav-out" href={import.meta.env.BASE_URL}>เปิดหน้าผู้เล่น</a>

        <div className="user-card">
          <div className="avatar" aria-hidden="true">{user.name.replace(/^อ\./, '').slice(0, 1)}</div>
          <div className="user-text">
            <div className="user-name">{user.name}</div>
            <div className="user-role">ผู้ดูแล</div>
          </div>
          <button type="button" className="icon-btn" aria-label="ออกจากระบบ" title="ออกจากระบบ" onClick={signOut}>
            <IconLogout />
          </button>
        </div>
      </nav>

      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
