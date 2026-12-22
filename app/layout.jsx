import { Gabarito, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const gabarito = Gabarito({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "TERPUSAT: Tumbuh Emas Rutin Pantau Usia Sehat Anak Tepus",
  description:
    "Layanan kalkulasi skrining tumbuh kembang balita dan informasi mitigasi gizi untuk masyarakat umum serta Posyandu di Kapanewon Tepus, Gunungkidul.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${gabarito.variable} ${plusJakartaSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
