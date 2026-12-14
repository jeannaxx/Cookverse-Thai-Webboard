import { createContext, useContext, useState } from 'react';
import { staff } from './data/mock.js';

// เข้าสู่ระบบแบบจำลอง — ใช้จนกว่าจะต่อ Supabase Auth
// มีบทบาทเดียวที่ต้องล็อกอิน คือ "ผู้ดูแล" (อาจารย์และแอดมินใช้สิทธิ์เดียวกัน) ผู้เล่นไม่ต้องมีบัญชี
const AuthContext = createContext(null);
const KEY = 'cookverse-webboard-user';

function load() {
  try {
    const u = JSON.parse(sessionStorage.getItem(KEY));
    return u?.role === 'staff' ? u : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(load);

  const login = (email) => {
    const known = staff.find((s) => s.email === email.toLowerCase());
    const next = { email, name: known?.name ?? email.split('@')[0], role: 'staff' };
    try { sessionStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ไม่มี storage ก็ใช้ได้ */ }
    setUser(next);
  };

  const logout = () => {
    try { sessionStorage.removeItem(KEY); } catch { /* ignore */ }
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
