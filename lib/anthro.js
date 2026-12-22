// Kalkulasi Antropometri WHO Anthro & Aturan Klasifikasi Decision Tree C4.5
// Fokus kalkulasi di browser tanpa penyimpanan lokal atau backend.

export const WHO_CURVES = {
  months: [0, 6, 12, 24, 36, 48, 60],
  boys: {
    median: [49.9, 67.6, 75.7, 87.8, 96.1, 103.3, 110.0],
    sd: [1.89, 2.35, 2.65, 3.25, 3.65, 4.05, 4.45],
  },
  girls: {
    median: [49.1, 65.7, 74.0, 86.4, 95.1, 102.7, 109.4],
    sd: [1.85, 2.3, 2.6, 3.2, 3.6, 4.0, 4.4],
  },
};

function interpolate(x, xArr, yArr) {
  if (x <= xArr[0]) return yArr[0];
  if (x >= xArr[xArr.length - 1]) return yArr[yArr.length - 1];
  for (let i = 0; i < xArr.length - 1; i++) {
    if (x >= xArr[i] && x <= xArr[i + 1]) {
      const t = (x - xArr[i]) / (xArr[i + 1] - xArr[i]);
      return yArr[i] + t * (yArr[i + 1] - yArr[i]);
    }
  }
  return yArr[0];
}

export function getWhoReference(usiaBulan, gender) {
  const curve = gender === "L" ? WHO_CURVES.boys : WHO_CURVES.girls;
  return {
    median: Number(interpolate(usiaBulan, WHO_CURVES.months, curve.median).toFixed(2)),
    sd: Number(interpolate(usiaBulan, WHO_CURVES.months, curve.sd).toFixed(2)),
  };
}

export function hitungSkrining(input) {
  const usia = Number(input.usiaBulan);
  const gender = input.gender === "P" ? "P" : "L";
  const tinggi = Number(input.tinggiCm);
  const berat = Number(input.beratKg);
  const lila = Number(input.lilaCm);
  const bblr = Boolean(input.riwayatBblr);
  const asi = Boolean(input.asiEksklusif);
  const airKarst = Boolean(input.airKarstKapur);
  const jambanSehat = Boolean(input.jambanSehat);

  const ref = getWhoReference(usia, gender);
  const zscoreTb = Number(((tinggi - ref.median) / ref.sd).toFixed(2));

  let kategoriZscore = "Normal (Gizi Baik)";
  let artiZscore = "Tinggi badan anak berada dalam rentang sehat sesuai usianya.";
  if (zscoreTb < -3.0) {
    kategoriZscore = "Sangat Pendek (Severely Stunted)";
    artiZscore = "Tinggi badan anak jauh di bawah standar rata-rata anak seusianya.";
  } else if (zscoreTb < -2.0) {
    kategoriZscore = "Pendek (Stunted)";
    artiZscore = "Tinggi badan anak berada di bawah standar rata-rata anak seusianya.";
  } else if (zscoreTb > 3.0) {
    kategoriZscore = "Tinggi";
    artiZscore = "Tinggi badan anak jauh di atas rata-rata anak seusianya.";
  }

  let statusLila = "Hijau (Gizi Baik)";
  let artiLila = "Lingkar lengan atas berada pada zona aman (cukup nutrisi).";
  if (lila < 11.5) {
    statusLila = "Merah (Gizi Buruk / Wasting Akut)";
    artiLila = "Lingkar lengan atas sangat kecil, menandakan kekurangan gizi berat dan perlu penanganan medis segera.";
  } else if (lila < 12.5) {
    statusLila = "Kuning (Waspada / Gizi Kurang)";
    artiLila = "Lingkar lengan atas mendekati batas bawah, menandakan anak perlu tambahan asupan gizi.";
  }

  let statusRisiko = "Normal (Optimal)";
  let tone = "normal";
  let riskScore = 12;
  let decisionRule = "Aturan 01: Z-Score TB/U >= -1,5 SD dan LiLA >= 12,5 cm.";
  let ringkasan =
    "Tinggi badan dan lingkar lengan atas anak berada pada rentang sesuai standar WHO. Pertumbuhan fisik terlihat proporsional untuk usianya.";
  const rekomendasi = [];

  if (zscoreTb < -2.0 || (zscoreTb < -1.8 && lila < 11.5)) {
    statusRisiko = "Risiko Tinggi (Stunted)";
    tone = "tinggi";
    riskScore = 88;
    decisionRule = "Aturan 03: Z-Score TB/U < -2,0 SD, atau Z-Score < -1,8 SD disertai LiLA < 11,5 cm.";
    ringkasan =
      "Hasil pengukuran berada di bawah batas aman standar WHO atau menunjukkan tanda kekurangan gizi akut. Segera periksakan anak ke bidan desa, Poskesdes, atau UPT Puskesmas Tepus I maupun Tepus II.";
    rekomendasi.push({
      judul: "Pemeriksaan medis lanjutan",
      isi: "Jadwalkan kunjungan ke UPT Puskesmas Tepus I atau Tepus II untuk pengukuran ulang resmi dan evaluasi gizi oleh tenaga kesehatan.",
    });
    rekomendasi.push({
      judul: "Fokus protein hewani harian",
      isi: "Pastikan anak mendapat asupan protein hewani setiap hari sesuai usia, misalnya telur, ikan laut segar pesisir Tepus, ayam, atau hati.",
    });
    rekomendasi.push({
      judul: "Kualitas air minum dan sanitasi",
      isi: "Endapkan dan masak air hingga mendidih sebelum diminum, terutama bila bersumber dari sumur daerah karst kapur atau penampungan air hujan.",
    });
  } else if (zscoreTb < -1.5 || (zscoreTb < -1.2 && (bblr || !asi))) {
    statusRisiko = "Waspada (Faltering Growth)";
    tone = "waspada";
    riskScore = 52;
    decisionRule = "Aturan 02: Z-Score TB/U < -1,5 SD, atau < -1,2 SD dengan riwayat BBLR atau tidak ASI eksklusif.";
    ringkasan =
      "Laju pertumbuhan anak mulai melambat atau mendekati batas bawah standar WHO. Kondisi ini masih dapat dikejar melalui tambahan makanan bergizi dan pemantauan rutin.";
    rekomendasi.push({
      judul: "Tambahan makanan bergizi lokal (PMT)",
      isi: "Berikan selingan kaya protein dan zat besi dari bahan sekitar Tepus, seperti olahan ikan laut lumat, telur, daun kelor, atau singkong.",
    });
    rekomendasi.push({
      judul: "Pantau ulang dalam 14 hari",
      isi: "Timbang berat badan dan ukur tinggi badan kembali dalam dua minggu di Posyandu terdekat untuk memastikan grafik pertumbuhan naik.",
    });
  } else {
    rekomendasi.push({
      judul: "Pertahankan pola makan seimbang",
      isi: "Teruskan variasi makanan harian dengan karbohidrat, protein hewani, sayur, dan buah sesuai pedoman Isi Piringku.",
    });
    rekomendasi.push({
      judul: "Rutin menimbang di Posyandu",
      isi: "Lanjutkan pemantauan bulanan di Posyandu terdekat agar setiap perubahan pertumbuhan cepat terdeteksi.",
    });
  }

  if (airKarst) {
    rekomendasi.push({
      judul: "Pengolahan air karst kapur",
      isi: "Gunakan saringan sederhana atau pengendapan sebelum merebus air minum agar endapan kapur berkurang dan aman bagi anak.",
    });
  }

  if (!jambanSehat) {
    rekomendasi.push({
      judul: "Kebersihan jamban dan cuci tangan",
      isi: "Pastikan pembuangan limbah keluarga tertutup dan biasakan cuci tangan pakai sabun sebelum menyiapkan makanan anak.",
    });
  }

  return {
    namaAnak: (input.namaAnak || "").trim() || "Anak (tanpa nama)",
    usiaBulan: usia,
    gender,
    tinggiCm: tinggi,
    beratKg: berat,
    lilaCm: lila,
    riwayatBblr: bblr,
    asiEksklusif: asi,
    airKarstKapur: airKarst,
    jambanSehat,
    medianWho: ref.median,
    sdWho: ref.sd,
    zscoreTb,
    kategoriZscore,
    artiZscore,
    statusLila,
    artiLila,
    statusRisiko,
    tone,
    riskScore,
    decisionRule,
    ringkasan,
    rekomendasi,
    waktuPeriksa: new Date().toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }),
  };
}

function escapeCsvCell(value) {
  const str = String(value ?? "");
  if (str.includes(";") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function eksporCsv(daftarHasil) {
  // Kolom Tinggi Badan (TB) dan Berat Badan (BB) dipisahkan rapi.
  // Tanpa kolom RT sesuai cakupan umum Kapanewon Tepus.
  const headers = [
    "No",
    "Tanggal Periksa",
    "Nama Anak",
    "Jenis Kelamin",
    "Usia (Bulan)",
    "Tinggi Badan (cm)",
    "Berat Badan (kg)",
    "LiLA (cm)",
    "Z-Score TB/U (SD)",
    "Kategori TB/U",
    "Status LiLA",
    "Riwayat BBLR",
    "ASI Eksklusif",
    "Air Karst Kapur",
    "Jamban Sehat",
    "Status Risiko",
  ];

  const rows = daftarHasil.map((item, idx) => [
    idx + 1,
    item.waktuPeriksa,
    item.namaAnak,
    item.gender === "L" ? "Laki-laki" : "Perempuan",
    item.usiaBulan,
    item.tinggiCm.toFixed(1),
    item.beratKg.toFixed(1),
    item.lilaCm.toFixed(1),
    item.zscoreTb.toFixed(2),
    item.kategoriZscore,
    item.statusLila,
    item.riwayatBblr ? "Ya" : "Tidak",
    item.asiEksklusif ? "Ya" : "Tidak",
    item.airKarstKapur ? "Ya" : "Tidak",
    item.jambanSehat ? "Ya" : "Tidak",
    item.statusRisiko,
  ]);

  // UTF-8 BOM + semicolon separator agar langsung rapi saat dibuka di Microsoft Excel Indonesia
  const csvContent =
    "\uFEFF" +
    [headers, ...rows].map((row) => row.map(escapeCsvCell).join(";")).join("\r\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "hasil-skrining-terpusat-tepus.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
