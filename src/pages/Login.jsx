import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth.jsx';
import AuthShell from '../components/AuthShell.jsx';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (user) return <Navigate to="/admin" replace />;

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('กรอกอีเมลและรหัสผ่าน');
      return;
    }
    login(email.trim());
    navigate('/admin');
  };

  return (
    <AuthShell>
      <form className="login-form" onSubmit={submit} noValidate>
        <div className="title-block">
          <h2>เข้าสู่ระบบผู้ดูแล</h2>
          <p className="muted">สำหรับอาจารย์และแอดมิน</p>
        </div>
        <label className="field">
          อีเมล
          <input type="email" placeholder="name@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
        </label>
        <div className="field">
          <div className="field-row">
            <label htmlFor="password">รหัสผ่าน</label>
            <Link to="/forgot-password" className="field-link">ลืมรหัสผ่าน</Link>
          </div>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
        </div>
        {error && <div className="error" role="alert">{error}</div>}
        <button type="submit" className="btn">เข้าสู่ระบบ</button>
        <p className="small muted form-foot">ยังไม่มีบัญชี? ขอให้ผู้ดูแลคนอื่นส่งอีเมลเชิญ</p>
        <Link to="/" className="player-link">เป็นผู้เล่น? ไม่ต้องล็อกอิน ใส่ชื่อแล้วเข้าเกมได้เลย</Link>
        <p className="small muted demo-note">โหมดทดลอง: ใส่อีเมลและรหัสผ่านอะไรก็ได้</p>
      </form>
    </AuthShell>
  );
}
