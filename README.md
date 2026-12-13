# Komik Kita

Situs katalog komik statis menggunakan HTML, CSS, dan JavaScript tanpa proses build atau dependensi.

## Fitur

- Filter manga, manhwa, manhua, dan genre.
- Daftar Ingin dibaca dan riwayat baca yang tersimpan di browser pembaca.
- Penanda sudah dibaca dan tombol untuk melanjutkan pratinjau.
- Daftar populer mingguan dan bulanan (angka contoh untuk demo).
- Katalog, pencarian judul, bookmark lokal, dan update bab.

Data bacaan disimpan di `localStorage`, sehingga hanya tersedia di browser dan perangkat tempat pembaca menggunakannya. Situs statis ini belum memakai akun atau server sinkronisasi. Katalog dan pembaca berisi konten contoh; tambahkan karya dan gambar yang kamu miliki atau berlisensi sebelum penggunaan publik. Newsletter masih berupa demo.

## Menjalankan lokal

Buka `index.html` langsung di browser, atau jalankan server lokal seperti `python -m http.server 8000` dari folder ini.

## Terbitkan ke GitHub Pages

1. Unggah isi folder ini ke repositori pada branch `main`.
2. Pilih **Settings → Pages → GitHub Actions** sebagai sumber deployment.
3. Workflow `.github/workflows/pages.yml` menerbitkan situs saat ada push ke `main`.
