/**
 * Root Layout (Server Component)
 * 
 * Layout global yang membungkus seluruh halaman aplikasi.
 * Mengandung Header/Navbar dan Footer agar konsisten di semua halaman.
 * Menggunakan Google Font Geist untuk tipografi modern.
 */

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Konfigurasi font Google
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadata untuk SEO
export const metadata = {
  title: {
    default: "Vinix Tech - Solusi Digital Terpercaya",
    template: "%s | Vinix Tech",
  },
  description:
    "Vinix Tech adalah perusahaan teknologi yang menyediakan solusi digital inovatif untuk membantu bisnis Anda berkembang.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {/* Header / Navbar */}
        <Navbar />

        {/* Konten Utama */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
