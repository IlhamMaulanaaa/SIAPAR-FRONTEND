import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="state-panel state-panel--page">
      <span className="eyebrow">404</span>
      <h1>Halaman tidak ditemukan</h1>
      <p>Alamat yang dibuka tidak tersedia pada aplikasi.</p>
      <Link className="button button--primary" to="/">
        Kembali ke dashboard
      </Link>
    </div>
  );
}
