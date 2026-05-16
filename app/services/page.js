/**
 * Services Page (Server Component)
 * 
 * Halaman yang menampilkan daftar layanan perusahaan.
 * Mendukung fitur pencarian dan filter menggunakan URL sebagai Source of Truth.
 * 
 * - searchParams digunakan untuk membaca parameter pencarian/filter dari URL
 * - ServicesSearch (Client Component) menangani input pencarian & filter
 * - Hasil filter tetap persisten di URL meski halaman di-refresh
 */

import { Suspense } from "react";
import servicesData from "@/data/services.json";
import ServicesSearch from "@/components/ServicesSearch";

// Metadata SEO halaman Services
export const metadata = {
  title: "Services",
  description: "Layanan teknologi digital VinixTech - Web Development, Mobile App, UI/UX Design, dan lainnya.",
};

// Mapping kategori ke layanan
const categoryMap = {
  web: ["Web Development"],
  mobile: ["Mobile App Development"],
  design: ["UI/UX Design"],
  cloud: ["Cloud Solutions"],
  data: ["Data Analytics"],
  security: ["Cybersecurity"],
};

export default async function ServicesPage({ searchParams }) {
  const params = await searchParams;
  const query = params?.q || "";
  const category = params?.category || "all";

  // Filter layanan berdasarkan searchParams dari URL
  let filteredServices = servicesData;

  // Filter berdasarkan query pencarian teks
  if (query) {
    const lowerQuery = query.toLowerCase();
    filteredServices = filteredServices.filter(
      (service) =>
        service.title.toLowerCase().includes(lowerQuery) ||
        service.description.toLowerCase().includes(lowerQuery) ||
        service.features.some((f) => f.toLowerCase().includes(lowerQuery))
    );
  }

  // Filter berdasarkan kategori
  if (category && category !== "all" && categoryMap[category]) {
    const allowedTitles = categoryMap[category];
    filteredServices = filteredServices.filter((service) =>
      allowedTitles.includes(service.title)
    );
  }

  return (
    <>
      {/* ===== Page Header ===== */}
      <section className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4">
            Layanan <span className="gradient-text">Kami</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Solusi teknologi komprehensif yang dirancang khusus untuk kebutuhan bisnis Anda.
          </p>
        </div>
      </section>

      {/* ===== Search & Filter (URL as Source of Truth) ===== */}
      <section className="pt-12 bg-white">
        <Suspense fallback={
          <div className="max-w-3xl mx-auto mb-12 px-4">
            <div className="h-12 w-full bg-slate-100 rounded-xl animate-pulse" />
          </div>
        }>
          <ServicesSearch />
        </Suspense>
      </section>

      {/* ===== Services Grid ===== */}
      <section className="pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredServices.length === 0 ? (
            /* Empty State */
            <div className="text-center py-16 animate-fade-in">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                Layanan Tidak Ditemukan
              </h3>
              <p className="text-slate-600">
                Tidak ada layanan yang cocok dengan pencarian Anda.
                Coba kata kunci yang berbeda.
              </p>
            </div>
          ) : (
            <>
              {/* Result count */}
              <p className="text-sm text-slate-500 mb-6 text-center">
                Menampilkan {filteredServices.length} dari {servicesData.length} layanan
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredServices.map((service, index) => (
                  <div
                    key={service.id}
                    className="group p-8 rounded-2xl border border-slate-100 bg-white hover:shadow-xl hover:border-blue-100 transition-all duration-300 hover:-translate-y-1"
                  >
                    {/* Icon */}
                    <div className="text-5xl mb-6">{service.icon}</div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-600 leading-relaxed mb-6 text-sm">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-center gap-2 text-sm text-slate-600"
                        >
                          <svg
                            className="w-4 h-4 text-cyan-500 flex-shrink-0"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* ===== Process Section ===== */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Cara Kerja Kami
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Proses pengerjaan yang terstruktur untuk hasil yang optimal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Konsultasi", desc: "Diskusi kebutuhan dan tujuan proyek Anda.", icon: "💬" },
              { step: "02", title: "Perencanaan", desc: "Menyusun roadmap dan arsitektur solusi.", icon: "📋" },
              { step: "03", title: "Development", desc: "Pengembangan dengan metodologi Agile.", icon: "⚙️" },
              { step: "04", title: "Deployment", desc: "Peluncuran dan dukungan pasca-produksi.", icon: "🚀" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white text-2xl shadow-lg">
                  {item.icon}
                </div>
                <div className="text-xs font-bold text-blue-600 mb-2 tracking-widest">
                  STEP {item.step}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
