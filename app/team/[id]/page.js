/**
 * Team Detail Page - Dynamic Route (Server Component)
 * 
 * Halaman detail anggota tim menggunakan Dynamic Route [id].
 * Merupakan Server Component yang melakukan data fetching
 * berdasarkan parameter ID dari URL.
 * 
 * Route: /team/[id]
 */

import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import teamData from "@/data/team.json";

/**
 * generateStaticParams - Pre-render semua halaman tim saat build time.
 * Menghasilkan daftar ID untuk Static Generation.
 */
export async function generateStaticParams() {
  return teamData.map((member) => ({
    id: member.id,
  }));
}

/**
 * generateMetadata - Metadata dinamis berdasarkan ID anggota tim.
 */
export async function generateMetadata({ params }) {
  const { id } = await params;
  const member = teamData.find((m) => m.id === id);

  if (!member) {
    return { title: "Anggota Tidak Ditemukan" };
  }

  return {
    title: member.name,
    description: member.bio,
  };
}

export default async function TeamDetailPage({ params }) {
  const { id } = await params;

  // Fetch data anggota berdasarkan ID (dari JSON lokal)
  const member = teamData.find((m) => m.id === id);

  // Jika anggota tidak ditemukan, tampilkan 404
  if (!member) {
    notFound();
  }

  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 mb-8 font-medium"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Kembali ke About
          </Link>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            {/* Photo */}
            <Image
              src={member.image}
              alt={member.name}
              width={160}
              height={160}
              className="rounded-2xl object-cover shadow-lg ring-4 ring-white"
            />

            {/* Info */}
            <div className="text-center md:text-left">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">
                {member.name}
              </h1>
              <p className="text-lg text-blue-600 font-semibold mb-4">
                {member.role}
              </p>
              <p className="text-slate-600 leading-relaxed max-w-xl">
                {member.bio}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Detail Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Skills */}
            <div className="p-8 rounded-2xl border border-slate-100 bg-white shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-5">
                Keahlian
              </h2>
              <div className="flex flex-wrap gap-2">
                {member.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="p-8 rounded-2xl border border-slate-100 bg-white shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-5">
                Kontak
              </h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-lg">
                    📧
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Email</p>
                    <p className="text-sm font-medium text-slate-900">
                      {member.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-lg">
                    💼
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Posisi</p>
                    <p className="text-sm font-medium text-slate-900">
                      {member.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Back link */}
          <div className="mt-12 text-center">
            <Link
              href="/about"
              className="inline-flex items-center px-6 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-semibold hover:border-blue-300 hover:text-blue-700 transition-all"
            >
              ← Lihat Semua Tim
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
