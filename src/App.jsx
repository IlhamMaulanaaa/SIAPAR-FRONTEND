import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AppShell from './components/AppShell';
import { useAuth } from './features/auth/AuthContext';
import AparPage from './pages/AparPage';
import LoginPage from './pages/LoginPage';
import LokasiPage from './pages/LokasiPage';
import NotFoundPage from './pages/NotFoundPage';
import TeknisiPage from './pages/TeknisiPage';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  return isAuthenticated ? (
    children
  ) : (
    <Navigate to="/login" state={{ from: location.pathname }} replace />
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route
          index
          element={
            <div className="state-panel state-panel--page">
              <span className="eyebrow">Dashboard</span>
              <h1>Selamat datang di SIAPAR</h1>
              <p>Ringkasan data akan ditampilkan pada halaman ini.</p>
            </div>
          }
        />
        <Route path="apar" element={<AparPage />} />
        <Route path="lokasi" element={<LokasiPage />} />
        <Route path="teknisi" element={<TeknisiPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
