# Website Portofolio Riska Maghfira

## Publish ke GitHub Pages
1. Login ke github.com, klik **New repository**.
2. Nama repo: `USERNAME.github.io` (ganti USERNAME dengan username GitHub Anda). Pilih **Public**, lalu **Create repository**.
3. Klik **uploading an existing file**, drag semua isi folder ini (bukan file zip-nya), lalu **Commit changes**.
4. Buka **Settings > Pages**. Source: **Deploy from a branch**, branch **main**, folder **/(root)**, **Save**.
5. Tunggu beberapa menit, lalu buka `https://USERNAME.github.io`.

## Menambah portofolio (cukup edit portfolio.js)
- **PDF report**: upload ke folder `assets/`, lalu isi `link: "assets/nama-file.pdf"`.
- **Figma**: Share > "Anyone with the link can view" > salin link, isi di `figma: "..."`.
- Edit langsung di GitHub: buka file, klik ikon pensil, lalu Commit.

## Sebelum publish
Semua isi repo publik. Untuk report stakeholder atau desain milik kantor atau klien:
minta izin dulu, dan hapus nama, angka, data pengguna, URL internal, serta kredensial.

## Template MVP report, API doc, dan timeline
- Timeline: edit daftar `TASKS` di bagian bawah `timeline.html`.
- `mvp-report.html` sudah berisi contoh lengkap (angka ilustratif, ganti dengan milik Anda). `api-doc.html` sudah lengkap dengan data dummy.
- Ganti semua teks di dalam `<mark>[...]</mark>`, lalu hapus tag `<mark>` dan `</mark>`.
- Perlu PDF: buka halamannya, Ctrl+P, pilih "Save as PDF".

## PDF API doc
Kartu API doc membuka `assets/api-doc.pdf`. Saat upload ke GitHub, pastikan folder `assets` ikut terupload. Kalau mengubah `api-doc.html`, cetak ulang ke PDF (Ctrl+P) dan timpa file tersebut.
