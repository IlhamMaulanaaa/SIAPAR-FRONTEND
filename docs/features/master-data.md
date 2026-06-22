# Master Data

Master data terdiri dari lokasi penempatan APAR dan teknisi pelaksana
pemeriksaan.

## Lokasi

Field yang digunakan mengikuti entity backend:

- nama gedung;
- lantai;
- nama ruangan;
- keterangan.

Lokasi digunakan sebagai relasi wajib pada data APAR. Penghapusan lokasi dapat
ditolak backend apabila masih digunakan oleh unit APAR.

## Teknisi

Data teknisi mencakup nama, NIP, nomor telepon, spesialisasi, dan status aktif.
Hanya teknisi aktif yang seharusnya dipilih saat membuat jadwal baru.

## Perilaku halaman

- Data dimuat saat halaman dibuka.
- Pencarian dilakukan pada data yang sudah diterima dari API.
- Form yang sama digunakan untuk tambah dan ubah data.
- Penghapusan selalu meminta konfirmasi pengguna.
- Pesan error dari backend ditampilkan tanpa menghilangkan isi form.
