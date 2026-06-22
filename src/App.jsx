import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './features/auth/AuthContext';

function Placeholder() {
  return (
    <main className="placeholder">
      <div>
        <span className="eyebrow">SIAPAR</span>
        <h1>Frontend sedang disiapkan</h1>
        <p>Fondasi aplikasi dan integrasi API telah tersedia.</p>
      </div>
    </main>
  );
}

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Placeholder />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Placeholder />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
