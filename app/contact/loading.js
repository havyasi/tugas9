/**
 * Contact Loading UI
 * 
 * Skeleton UI khusus untuk halaman contact.
 * Menampilkan skeleton dari form dan info kontak
 * saat konten halaman contact sedang dimuat.
 */

export default function ContactLoading() {
  return (
    <div className="animate-pulse">
      {/* Header Skeleton */}
      <section className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="h-12 w-72 bg-slate-200/60 rounded-xl mx-auto mb-4" />
          <div className="h-5 w-96 max-w-full bg-slate-100/80 rounded-lg mx-auto" />
        </div>
      </section>

      {/* Content Skeleton */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Info Skeleton */}
            <div>
              <div className="h-8 w-48 bg-slate-200/60 rounded-lg mb-6" />
              <div className="space-y-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex-shrink-0" />
                    <div className="flex-1">
                      <div className="h-4 w-20 bg-slate-200/60 rounded-lg mb-2" />
                      <div className="h-4 w-48 bg-slate-100/60 rounded-lg" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form Skeleton */}
            <div className="p-8 rounded-2xl border border-slate-100 bg-white">
              <div className="h-8 w-40 bg-slate-200/60 rounded-lg mb-6" />
              <div className="space-y-5">
                {[1, 2, 3].map((i) => (
                  <div key={i}>
                    <div className="h-4 w-24 bg-slate-200/60 rounded-lg mb-2" />
                    <div className="h-12 w-full bg-slate-100/40 rounded-xl" />
                  </div>
                ))}
                <div>
                  <div className="h-4 w-16 bg-slate-200/60 rounded-lg mb-2" />
                  <div className="h-28 w-full bg-slate-100/40 rounded-xl" />
                </div>
                <div className="h-12 w-full bg-blue-200/40 rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
