import { useState } from 'react';
import { LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Alert } from '../components/Feedback';
import { APP_NAME } from '../config/app';
import { useAuth } from '../features/auth/AuthContext';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login(form.email.trim(), form.password);
      navigate(location.state?.from || '/', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <section className="login-intro">
        <div className="login-intro__content">
          <span className="brand__mark brand__mark--large">
            <ShieldCheck size={34} />
          </span>
          <span className="eyebrow">Sistem keselamatan gedung</span>
          <h1>Pastikan setiap APAR siap saat dibutuhkan.</h1>
          <p>
            Kelola unit, jadwal pemeriksaan, dan riwayat perawatan dalam satu
            aplikasi.
          </p>
        </div>
      </section>

      <section className="login-panel">
        <form className="login-form" onSubmit={handleSubmit}>
          <div>
            <span className="eyebrow">{APP_NAME}</span>
            <h2>Masuk ke aplikasi</h2>
            <p>Gunakan akun yang telah terdaftar pada sistem.</p>
          </div>

          {error && <Alert>{error}</Alert>}

          <label className="field">
            <span>Email</span>
            <div className="field__control">
              <Mail size={18} />
              <input
                type="email"
                value={form.email}
                placeholder="nama@perusahaan.com"
                autoComplete="email"
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    email: event.target.value,
                  }))
                }
                required
              />
            </div>
          </label>

          <label className="field">
            <span>Kata sandi</span>
            <div className="field__control">
              <LockKeyhole size={18} />
              <input
                type="password"
                value={form.password}
                placeholder="Masukkan kata sandi"
                autoComplete="current-password"
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    password: event.target.value,
                  }))
                }
                required
              />
            </div>
          </label>

          <button className="button button--primary" disabled={submitting}>
            {submitting ? 'Memproses...' : 'Masuk'}
          </button>
        </form>
      </section>
    </div>
  );
}
