# TERPUSAT

**Tumbuh Emas Rutin Pantau Usia Sehat Anak Tepus**

Aplikasi web **Next.js** untuk kalkulasi awal pertumbuhan balita (usia 0 sampai 60 bulan) dan informasi mitigasi gizi bagi masyarakat umum serta Posyandu di wilayah **Kapanewon Tepus, Kabupaten Gunungkidul, D.I. Yogyakarta**.

## Fokus dan Fitur Utama

1. **Penggunaan umum dan Posyandu**: Mudah digunakan oleh orang tua maupun kader tanpa perlu login atau pengaturan server.
2. **Istilah medis dengan arti sederhana**: Menampilkan istilah medis seperti Z-Score TB/U, LiLA, Stunting, Growth Faltering, BBLR, ASI Eksklusif, PMT, dan Wasting disertai penjelasan bahasa sehari-hari.
3. **Tanpa backend atau penyimpanan lokal**: Seluruh kalkulasi WHO Anthro dan aturan klasifikasi berjalan langsung di browser. Daftar hasil pada halaman bersifat sementara selama tab terbuka.
4. **Ekspor CSV / Excel rapi**: Kolom **Tinggi Badan (cm)** dan **Berat Badan (kg)** dipisahkan ke kolom tersendiri, tanpa kolom RT.
5. **Kontak Puskesmas Kapanewon Tepus**: Menampilkan **UPT Puskesmas Tepus I** dan **UPT Puskesmas Tepus II** sebagai tujuan konsultasi dan rujukan resmi.
6. **Notifikasi tengah layar**: Menampilkan notifikasi validasi, hasil perhitungan, dan status unduhan di tengah layar dengan efek blur latar belakang serta tombol **OK**.

## Cara Menjalankan

```bash
npm install
npm run dev
```

Lalu buka `http://localhost:3000` di browser.

Untuk build produksi:

```bash
npm run build
npm run start
```

## Struktur Utama

- `app/layout.jsx` : Pengaturan font (`Gabarito` & `Plus Jakarta Sans`) dan metadata halaman.
- `app/globals.css` : Token warna, bayangan lembut (*soft-dough*), tata letak responsif, dan modal notifikasi.
- `app/page.jsx` : Halaman utama TERPUSAT.
- `components/Navbar.jsx` : Navigasi atas tanpa duplikasi menu (Beranda, Panduan Gizi, Istilah Medis, Kontak, dan tombol Mulai Skrining).
- `components/NotificationModal.jsx` : Dialog notifikasi di tengah layar dengan latar blur dan tombol OK.
- `components/TerpusatApp.jsx` : Kalkulator skrining, tampilan hasil, tabel sesi sementara, panduan gizi lokal, glosarium medis, dan kontak Puskesmas.
- `lib/anthro.js` : Perhitungan Z-Score TB/U (WHO), evaluasi LiLA, aturan klasifikasi risiko, dan fungsi ekspor CSV/Excel.
- `lib/data.js` : Data glosarium medis sederhana, panduan gizi lokal Tepus, dan kontak UPT Puskesmas Tepus I & II.
- `public/assets/` : Aset gambar lokal.

## Catatan

Hasil perhitungan TERPUSAT merupakan skrining awal informatif dan bukan pengganti diagnosis dokter atau bidan. Untuk pemeriksaan resmi atau kondisi darurat,  segera hubungi UPT Puskesmas Tepus I atau UPT Puskesmas Tepus II.
