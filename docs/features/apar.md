# Manajemen APAR

Halaman APAR menjadi pusat inventaris unit pemadam api ringan.

## Data unit

- kode unit;
- jenis APAR;
- kapasitas;
- merek;
- tanggal produksi;
- tanggal kedaluwarsa;
- tekanan standar;
- kondisi;
- lokasi penempatan.

Nama field dan relasi pada request mengikuti entity `Apar` pada backend.
Contoh relasi lokasi:

```json
{
  "lokasi": {
    "idLokasi": 4
  }
}
```

## Validasi

- Kode unit, jenis, merek, kapasitas, tanggal, dan lokasi wajib diisi.
- Kapasitas harus lebih besar dari nol.
- Tanggal kedaluwarsa harus setelah tanggal produksi.
- Kode unit harus unik; aturan ini divalidasi kembali oleh database.

## Pencarian dan filter

Pencarian mencakup kode unit, jenis, merek, serta nama lokasi. Filter kondisi
menggunakan nilai `Baik`, `Perawatan`, dan `Rusak`.
