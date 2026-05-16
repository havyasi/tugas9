/**
 * Dashboard Page (Server Component)
 * 
 * Halaman dashboard yang dilindungi oleh proxy (middleware).
 * Hanya bisa diakses jika user memiliki session cookie yang valid.
 * Jika tidak ada session, proxy akan redirect ke halaman utama.
 */

import Link from "next/link";

export const metadata = {
  title: "Dashboard",
  description: "Dashboard admin VinixTech - Area terlindungi.",
};

export default function DashboardPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4">
            <span className="gradient-text">Dashboard</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Selamat datang di area terlindungi. Halaman ini hanya bisa diakses
            dengan otentikasi yang valid.
          </p>
        </div>
      </section>

      {/* Dashboard Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { label: "Total Pesan", value: "24", icon: "📬", color: "from-blue-500 to-blue-600" },
              { label: "Subscriber", value: "156", icon: "📧", color: "from-cyan-500 to-cyan-600" },
              { label: "Proyek Aktif", value: "8", icon: "🚀", color: "from-indigo-500 to-indigo-600" },
              { label: "Tim", value: "6", icon: "👥", color: "from-emerald-500 to-emerald-600" },
            ].map((stat, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl">{stat.icon}</span>
                  <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${stat.color} text-white text-xs font-semibold`}>
                    Live
                  </div>
                </div>
                <p className="text-3xl font-extrabold text-slate-900">{stat.value}</p>
                <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Info Card */}
          <div className="p-8 rounded-2xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-2xl flex-shrink-0">
                🔒
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                  Rute Terlindungi oleh Proxy
                </h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Halaman ini dilindungi oleh <code className="px-2 py-0.5 rounded bg-blue-100 text-blue-700 text-sm font-mono">proxy.js</code> di 
                  root project. Proxy (pengganti middleware di Next.js 16) mengecek keberadaan session cookie sebelum mengizinkan akses. 
                  Jika tidak ada session yang valid, pengguna akan di-redirect ke halaman utama.
                </p>
                <Link
                  href="/"
                  className="inline-flex items-center px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all"
                >
                  Kembali ke Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
