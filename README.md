# SIAPAR Frontend

Antarmuka web untuk Sistem Informasi Administrasi dan Pemeriksaan APAR.

## Menjalankan aplikasi

```bash
npm install
copy .env.example .env
npm run dev
```

Backend lokal harus tersedia pada `http://localhost:8080` atau sesuaikan
`VITE_API_BASE_URL` pada file `.env`.

## Pemeriksaan kualitas

```bash
npm run lint
npm run build
```

Dokumentasi arsitektur tersedia di [docs/architecture.md](docs/architecture.md).
