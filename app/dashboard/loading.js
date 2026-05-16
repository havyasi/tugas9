/**
 * Dashboard Loading UI
 * 
 * Skeleton UI khusus untuk halaman dashboard.
 * Menampilkan skeleton dari stats cards dan info panel
 * saat konten dashboard sedang dimuat.
 */

export default function DashboardLoading() {
  return (
    <div className="animate-pulse">
      {/* Header Skeleton */}
      <section className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="h-12 w-64 bg-slate-200/60 rounded-xl mx-auto mb-4" />
          <div className="h-5 w-96 max-w-full bg-slate-100/80 rounded-lg mx-auto" />
        </div>
      </section>

      {/* Stats Skeleton */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-slate-100 bg-white"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-slate-200/60 rounded-lg" />
                  <div className="h-6 w-14 bg-blue-200/30 rounded-full" />
                </div>
                <div className="h-8 w-16 bg-slate-200/60 rounded-lg mb-2" />
                <div className="h-4 w-24 bg-slate-100/60 rounded-lg" />
              </div>
            ))}
          </div>

          {/* Info Card Skeleton */}
          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-200/60 flex-shrink-0" />
              <div className="flex-1">
                <div className="h-6 w-64 bg-slate-200/60 rounded-lg mb-3" />
                <div className="h-4 w-full bg-slate-100/60 rounded-lg mb-2" />
                <div className="h-4 w-3/4 bg-slate-100/40 rounded-lg mb-4" />
                <div className="h-10 w-36 bg-blue-200/30 rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
