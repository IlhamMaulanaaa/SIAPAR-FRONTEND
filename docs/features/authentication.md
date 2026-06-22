# Autentikasi dan Kerangka Aplikasi

## Ruang lingkup

- Login menggunakan endpoint `POST /api/auth/login`.
- Penyimpanan token JWT dan profil pengguna pada local storage.
- Pengalihan otomatis ke halaman login saat API mengembalikan status 401.
- Route aplikasi hanya dapat dibuka setelah pengguna berhasil login.
- Navigasi desktop dan mobile menggunakan satu struktur menu.

## Respons login

Frontend mengikuti bentuk respons backend:

```json
{
  "token": "jwt-token",
  "type": "Bearer",
  "id": 1,
  "email": "admin@example.com",
  "nama": "Administrator",
  "role": "ADMIN"
}
```

## Catatan

Backend perlu mengizinkan origin frontend melalui konfigurasi CORS. Untuk
deployment publik, backend juga harus menggunakan HTTPS agar tidak diblokir
oleh browser.
