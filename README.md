<<<<<<< HEAD
# Terpusat 🩺
### Sistem Deteksi Dini & Antropometri Balita Berbasis Decision Tree C4.5 & WHO Anthro
=======
# TERPUSAT
>>>>>>> 9581289fac2cfbc374200651d51952a4db297eb1

**Tumbuh Emas Rutin Pantau Usia Sehat Anak Tepus**

Aplikasi web **Next.js** untuk kalkulasi skrining awal pertumbuhan balita (usia 0–60 bulan) dan informasi mitigasi gizi bagi masyarakat umum serta Posyandu di wilayah **Kapanewon Tepus, Kabupaten Gunungkidul, D.I. Yogyakarta**.

> **Program Kerja Teknologi Tepat Guna (TTG)**  
> **KKN-T Kelompok 39 Universitas Duta Bangsa** — Kapanewon Tepus, Gunungkidul.

---

## Visualisasi Sistem

| Halaman Beranda | Form Skrining Balita | Hasil Skrining & Rekomendasi |
| :---: | :---: | :---: |
| ![Halaman Beranda TERPUSAT](public/assets/screenshot-beranda.png) | ![Form Skrining Balita](public/assets/screenshot-skrining.png) | ![Hasil Skrining](public/assets/screenshot-hasil.png) |

---

## Fokus dan Fitur Utama

1. **Penggunaan Umum dan Posyandu**: Mudah digunakan oleh orang tua maupun kader Posyandu tanpa perlu login atau pengaturan server.
2. **Istilah Medis dengan Arti Sederhana**: Menampilkan istilah medis seperti Z-Score TB/U, LiLA, Stunting, Growth Faltering, BBLR, ASI Eksklusif, PMT, dan Wasting disertai penjelasan bahasa sehari-hari.
3. **Tanpa Backend atau Penyimpanan Lokal**: Seluruh kalkulasi WHO Anthro dan aturan klasifikasi berjalan langsung di browser. Daftar hasil pada halaman bersifat sementara selama tab terbuka.
4. **Ekspor CSV / Excel Rapi**: Kolom **Tinggi Badan (cm)** dan **Berat Badan (kg)** dipisahkan ke kolom tersendiri untuk memudahkan rekapitulasi kader.
5. **Kontak Puskesmas Kapanewon Tepus**: Menampilkan **UPT Puskesmas Tepus I** dan **UPT Puskesmas Tepus II** sebagai tujuan konsultasi dan rujukan resmi.
6. **Notifikasi Tengah Layar**: Menampilkan notifikasi validasi, hasil perhitungan, dan status unduhan di tengah layar dengan efek blur latar belakang serta tombol **OK**.

---

## Referensi Medis & Standar yang Diterapkan

Perhitungan skrining pada `lib/anthro.js` mengacu pada standar antropometri dan pedoman gizi berikut:

1. **WHO Child Growth Standards (WHO Anthro 2006)**  
   Digunakan untuk menghitung **Z-Score Tinggi Badan menurut Umur (TB/U)** anak usia 0–60 bulan menggunakan interpolasi kurva median dan standar deviasi (SD) berdasarkan jenis kelamin (laki-laki dan perempuan):
   $$\text{Z-Score TB/U} = \frac{\text{Tinggi Badan Anak} - \text{Median WHO}}{\text{SD WHO}}$$

2. **Permenkes RI No. 2 Tahun 2020 tentang Standar Antropometri Anak**  
   Digunakan untuk mengklasifikasikan status pertumbuhan berdasarkan nilai Z-Score TB/U:
   - `Z-Score < -3,0 SD` : **Sangat Pendek** (*Severely Stunted*)
   - `-3,0 SD ≤ Z-Score < -2,0 SD` : **Pendek** (*Stunted*)
   - `-2,0 SD ≤ Z-Score ≤ +3,0 SD` : **Normal** (Gizi Baik)
   - `Z-Score > +3,0 SD` : **Tinggi**

3. **Standar Evaluasi Lingkar Lengan Atas (LiLA / MUAC — WHO & Kemenkes RI)**  
   Digunakan untuk mendeteksi risiko kekurangan gizi akut (*wasting*):
   - `LiLA < 11,5 cm` : **Merah** (Gizi Buruk / *Wasting* Akut)
   - `11,5 cm ≤ LiLA < 12,5 cm` : **Kuning** (Waspada / Gizi Kurang)
   - `LiLA ≥ 12,5 cm` : **Hijau** (Gizi Baik)

4. **Aturan Klasifikasi Risiko (Decision Tree C4.5)**  
   Mengombinasikan indikator antropometri (Z-Score TB/U dan LiLA) dengan faktor risiko lokal seperti riwayat **BBLR**, status **ASI Eksklusif**, akses **air karst/kapur**, dan kepemilikan **jamban sehat**.

---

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

---

## Struktur Utama

- `app/layout.jsx` : Pengaturan font (`Gabarito` & `Plus Jakarta Sans`) dan metadata halaman.
- `app/globals.css` : Token warna, bayangan lembut (*soft-dough*), tata letak responsif, dan modal notifikasi.
- `app/page.jsx` : Halaman utama TERPUSAT.
- `components/Navbar.jsx` : Navigasi atas (Beranda, Panduan Gizi, Istilah Medis, Kontak, dan tombol Mulai Skrining).
- `components/NotificationModal.jsx` : Dialog notifikasi di tengah layar dengan latar blur dan tombol OK.
- `components/TerpusatApp.jsx` : Kalkulator skrining, tampilan hasil, tabel sesi sementara, panduan gizi lokal, glosarium medis, dan kontak Puskesmas.
- `lib/anthro.js` : Perhitungan Z-Score TB/U (WHO), evaluasi LiLA, aturan klasifikasi risiko, dan fungsi ekspor CSV/Excel.
- `lib/data.js` : Data glosarium medis sederhana, panduan gizi lokal Tepus, dan kontak UPT Puskesmas Tepus I & II.
- `public/assets/` : Aset gambar lokal (`hero-posyandu.jpg`, `mom-baby.jpg`, `nutrition-local.jpg`).

---

## Catatan

Hasil perhitungan TERPUSAT merupakan skrining awal informatif dan **bukan pengganti diagnosis dokter atau bidan**. Untuk pemeriksaan resmi atau kondisi darurat, segera hubungi **UPT Puskesmas Tepus I** atau **UPT Puskesmas Tepus II**.
