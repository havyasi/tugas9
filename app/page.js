/**
 * Home Page (Server Component)
 * 
 * Halaman utama perusahaan yang menampilkan hero section,
 * ringkasan layanan, dan CTA (Call to Action).
 * Merupakan Server Component (default) - tidak memerlukan "use client".
 */

import Link from "next/link";

// Data ringkasan layanan unggulan
const highlights = [
  {
    icon: "🚀",
    title: "Inovasi Terdepan",
    description: "Teknologi terbaru untuk solusi digital yang modern dan efisien.",
  },
  {
    icon: "🤝",
    title: "Tim Profesional",
    description: "Didukung oleh tim berpengalaman di berbagai bidang teknologi.",
  },
  {
    icon: "⚡",
    title: "Pengerjaan Cepat",
    description: "Proses development yang agile untuk hasil tepat waktu.",
  },
];

// Statistik perusahaan
const stats = [
  { value: "50+", label: "Proyek Selesai" },
  { value: "30+", label: "Klien Puas" },
  { value: "6", label: "Anggota Tim" },
  { value: "3+", label: "Tahun Pengalaman" },
];

export default function HomePage() {
  return (
    <>
      {/* ===== Hero Section ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/20">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-1.5 mb-6 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
              Solusi Digital Terpercaya
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight mb-6">
              Wujudkan Ide Digital{" "}
              <span className="gradient-text">Bersama Kami</span>
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-10 max-w-2xl mx-auto">
              VinixTech membantu bisnis Anda bertransformasi secara digital
              dengan solusi teknologi yang inovatif, scalable, dan berkualitas tinggi.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/services"
                className="inline-flex items-center px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 text-base"
              >
                Lihat Layanan
                <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center px-8 py-3.5 rounded-xl border-2 border-slate-200 text-slate-700 font-semibold hover:border-blue-300 hover:text-blue-700 transition-all duration-300 text-base"
              >
                Tentang Kami
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Highlights Section ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Mengapa Memilih <span className="gradient-text">VinixTech</span>?
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Kami berkomitmen memberikan layanan terbaik dengan standar kualitas tinggi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl border border-slate-100 bg-white hover:shadow-xl hover:border-blue-100 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-4xl mb-5">{item.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Stats Section ===== */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl sm:text-5xl font-extrabold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-blue-100 text-sm font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA Section ===== */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Siap Memulai Proyek Anda?
          </h2>
          <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
            Konsultasikan kebutuhan digital Anda dengan tim kami secara gratis.
            Kami siap membantu mewujudkan visi digital Anda.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 text-base"
          >
            Hubungi Kami Sekarang
          </Link>
        </div>
      </section>
    </>
  );
}
