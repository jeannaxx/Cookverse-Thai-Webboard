import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth.jsx';
import Layout from './components/Layout.jsx';
import PublicLayout from './components/PublicLayout.jsx';
import Login from './pages/Login.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import SetPassword from './pages/SetPassword.jsx';
import Play from './pages/Play.jsx';
import MyScores from './pages/MyScores.jsx';
import Overview from './pages/Overview.jsx';
import Sessions from './pages/Sessions.jsx';
import SessionDetail from './pages/SessionDetail.jsx';
import Menus from './pages/Menus.jsx';
import Leaderboard from './pages/Leaderboard.jsx';
import Users from './pages/Users.jsx';

function RequireStaff({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

// ผู้เล่น (ไม่ต้องมีบัญชี): / เข้าเล่น · /leaderboard อันดับ · /me คะแนนของฉัน
// ผู้ดูแล (อาจารย์ / แอดมิน ล็อกอินด้วยอีเมล): /admin/*
export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Play />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="me" element={<MyScores />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/set-password" element={<SetPassword />} />

        <Route
          path="/admin"
          element={
            <RequireStaff>
              <Layout />
            </RequireStaff>
          }
        >
          <Route index element={<Overview />} />
          <Route path="sessions" element={<Sessions />} />
          <Route path="sessions/:id" element={<SessionDetail />} />
          <Route path="leaderboard" element={<Leaderboard staff />} />
          <Route path="menus" element={<Menus />} />
          <Route path="users" element={<Users />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}
