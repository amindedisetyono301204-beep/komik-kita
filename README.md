# Komik Kita

Situs katalog komik statis menggunakan HTML, CSS, dan JavaScript tanpa proses build atau dependensi.

## Menjalankan lokal

Buka `index.html` langsung di browser, atau jalankan server lokal seperti `python -m http.server 8000` dari folder ini.

## Terbitkan ke GitHub Pages

1. Buat repositori GitHub baru.
2. Unggah isi folder ini ke repositori dan gunakan branch `main`.
3. Buka **Settings → Pages** dan pilih **GitHub Actions** sebagai sumber deployment.
4. Workflow `.github/workflows/pages.yml` akan menerbitkan situs saat ada push ke `main`.

Situs ini berisi contoh katalog dan pembaca pratinjau. Ganti data di `app.js` dengan judul dan ilustrasi yang kamu miliki atau berlisensi sebelum dibuka untuk umum.
