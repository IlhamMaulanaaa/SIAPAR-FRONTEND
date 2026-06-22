# Arsitektur Frontend

Frontend SIAPAR menggunakan React dan Vite. Aplikasi berkomunikasi dengan REST API
Spring Boot melalui satu lapisan HTTP pada `src/lib/http.js`.

## Struktur utama

- `src/components`: komponen antarmuka yang digunakan lintas fitur.
- `src/features`: state dan komponen yang spesifik terhadap domain.
- `src/pages`: halaman yang dipetakan ke route.
- `src/services`: definisi endpoint API.
- `src/styles`: stylesheet global dan komponen.

## Keputusan teknis

- `HashRouter` dipilih supaya route tetap dapat dibuka saat aplikasi ditempatkan
  pada GitHub Pages tanpa konfigurasi rewrite server.
- URL API dibaca dari `VITE_API_BASE_URL`.
- Token JWT disimpan pada local storage karena backend menggunakan autentikasi
  stateless berbasis header Authorization.
- Semua respons HTTP diproses oleh satu fungsi agar penanganan error dan sesi
  konsisten.
