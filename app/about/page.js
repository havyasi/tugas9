/**
 * About Page (Server Component)
 * 
 * Halaman tentang perusahaan yang menampilkan profil perusahaan,
 * visi-misi, dan daftar anggota tim dari data JSON lokal.
 * 
 * Menggunakan Server Component (default) untuk data fetching
 * dari file JSON lokal (simulasi fetch).
 */

import Link from "next/link";
import Image from "next/image";
import teamData from "@/data/team.json";

// Metadata SEO halaman About
export const metadata = {
  title: "About",
  description: "Kenali lebih dekat VinixTech - perusahaan teknologi yang berkomitmen pada inovasi digital.",
};

export default function AboutPage() {
  return (
    <>
      {/* ===== Page Header ===== */}
      <section className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4">
            Tentang <span className="gradient-text">Kami</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Mengenal lebih dekat tim dan perjalanan VinixTech dalam dunia teknologi digital.
          </p>
        </div>
      </section>

      {/* ===== Company Story ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Ilustrasi */}
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto rounded-2xl bg-gradient-to-br from-blue-100 to-cyan-50 flex items-center justify-center text-8xl shadow-lg">
                🏢
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg">
                💡
              </div>
            </div>

            {/* Deskripsi */}
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Perjalanan <span className="gradient-text">VinixTech</span>
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  VinixTech didirikan dengan semangat untuk membawa inovasi teknologi
                  yang berkualitas tinggi dan terjangkau bagi bisnis di Indonesia.
                </p>
                <p>
                  Berawal dari tim kecil yang berdedikasi, kini kami telah berkembang
                  menjadi perusahaan teknologi yang dipercaya oleh berbagai klien dari
                  beragam industri.
                </p>
                <p>
                  Kami percaya bahwa teknologi harus menjadi enabler, bukan barrier.
                  Oleh karena itu, kami selalu mengutamakan solusi yang user-friendly,
                  scalable, dan dapat diandalkan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Visi & Misi ===== */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Visi & Misi
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Visi */}
            <div className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center text-2xl mb-5">
                🔭
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Visi</h3>
              <p className="text-slate-600 leading-relaxed">
                Menjadi perusahaan teknologi terdepan di Indonesia yang mampu
                memberikan solusi digital inovatif dan berdampak positif bagi masyarakat.
              </p>
            </div>

            {/* Misi */}
            <div className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 rounded-xl bg-cyan-100 flex items-center justify-center text-2xl mb-5">
                🎯
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Misi</h3>
              <ul className="text-slate-600 leading-relaxed space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-500 mt-1">✓</span>
                  Menghadirkan solusi teknologi berkualitas tinggi
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-500 mt-1">✓</span>
                  Memberdayakan bisnis melalui transformasi digital
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-500 mt-1">✓</span>
                  Mengembangkan talenta teknologi lokal
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Team Section (Data Fetching dari JSON lokal) ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Tim <span className="gradient-text">Kami</span>
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Kenali para profesional di balik setiap solusi VinixTech.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamData.map((member) => (
              <Link
                key={member.id}
                href={`/team/${member.id}`}
                className="group block p-6 rounded-2xl border border-slate-100 bg-white hover:shadow-xl hover:border-blue-100 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center gap-4 mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={64}
                    height={64}
                    className="rounded-full object-cover ring-2 ring-slate-100 group-hover:ring-blue-200 transition-all"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-sm text-blue-600 font-medium">
                      {member.role}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                  {member.bio}
                </p>
                <div className="mt-4 text-sm text-blue-600 font-medium group-hover:underline">
                  Lihat Profil →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
