/**
 * Services Loading UI
 * 
 * Skeleton UI khusus untuk halaman services.
 * Menampilkan skeleton dari service cards grid
 * saat konten halaman services sedang dimuat.
 */

export default function ServicesLoading() {
  return (
    <div className="animate-pulse">
      {/* Header Skeleton */}
      <section className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="h-12 w-64 bg-slate-200/60 rounded-xl mx-auto mb-4" />
          <div className="h-5 w-96 max-w-full bg-slate-100/80 rounded-lg mx-auto" />
        </div>
      </section>

      {/* Services Grid Skeleton */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="p-8 rounded-2xl border border-slate-100 bg-white"
              >
                <div className="w-14 h-14 bg-slate-200/60 rounded-xl mb-6" />
                <div className="h-6 w-3/4 bg-slate-200/60 rounded-lg mb-3" />
                <div className="h-4 w-full bg-slate-100/60 rounded-lg mb-2" />
                <div className="h-4 w-5/6 bg-slate-100/40 rounded-lg mb-6" />
                {/* Features skeleton */}
                <div className="space-y-2">
                  {[1, 2, 3, 4].map((j) => (
                    <div key={j} className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-cyan-100 rounded-full flex-shrink-0" />
                      <div className="h-3 w-32 bg-slate-100/60 rounded-lg" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
