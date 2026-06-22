import { useState } from 'react';
import {
  Bell,
  CalendarDays,
  ClipboardCheck,
  Flame,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { APP_NAME } from '../config/app';
import { useAuth } from '../features/auth/AuthContext';

const navigation = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Data APAR', path: '/apar', icon: Flame },
  { label: 'Jadwal Pemeriksaan', path: '/jadwal', icon: CalendarDays },
  { label: 'Riwayat Perawatan', path: '/riwayat', icon: ClipboardCheck },
  { label: 'Lokasi', path: '/lokasi', icon: MapPin },
  { label: 'Teknisi', path: '/teknisi', icon: Users },
];

export default function AppShell() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar--open' : ''}`}>
        <div className="brand">
          <span className="brand__mark">
            <ShieldCheck size={23} />
          </span>
          <div>
            <strong>{APP_NAME}</strong>
            <small>Manajemen APAR</small>
          </div>
          <button
            className="icon-button sidebar__close"
            type="button"
            aria-label="Tutup navigasi"
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="navigation">
          <span className="navigation__label">Menu utama</span>
          {navigation.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `navigation__item ${isActive ? 'navigation__item--active' : ''}`
              }
            >
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__footer">
          <div className="user-card">
            <span className="user-card__avatar">
              {user?.nama?.charAt(0)?.toUpperCase() || 'U'}
            </span>
            <div>
              <strong>{user?.nama || 'Pengguna'}</strong>
              <small>{user?.role || '-'}</small>
            </div>
          </div>
          <button className="logout-button" type="button" onClick={logout}>
            <LogOut size={18} />
            Keluar
          </button>
        </div>
      </aside>

      {menuOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Tutup navigasi"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <div className="app-main">
        <header className="topbar">
          <button
            className="icon-button mobile-menu"
            type="button"
            aria-label="Buka navigasi"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} />
          </button>
          <div className="topbar__title">
            <strong>Sistem Pemeriksaan APAR</strong>
            <span>Monitoring dan pencatatan unit</span>
          </div>
          <button className="icon-button" type="button" aria-label="Notifikasi">
            <Bell size={21} />
          </button>
        </header>
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
