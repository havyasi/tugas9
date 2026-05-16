/**
 * About Loading UI
 * 
 * Skeleton UI khusus untuk halaman about.
 * Menampilkan skeleton dari company story, visi-misi, dan team grid
 * saat konten halaman about sedang dimuat.
 */

export default function AboutLoading() {
  return (
    <div className="animate-pulse">
      {/* Header Skeleton */}
      <section className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="h-12 w-64 bg-slate-200/60 rounded-xl mx-auto mb-4" />
          <div className="h-5 w-96 max-w-full bg-slate-100/80 rounded-lg mx-auto" />
        </div>
      </section>

      {/* Company Story Skeleton */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="aspect-square max-w-md mx-auto rounded-2xl bg-slate-200/40 w-full" />
            <div>
              <div className="h-8 w-64 bg-slate-200/60 rounded-lg mb-6" />
              <div className="space-y-4">
                <div className="h-4 w-full bg-slate-100/60 rounded-lg" />
                <div className="h-4 w-5/6 bg-slate-100/40 rounded-lg" />
                <div className="h-4 w-full bg-slate-100/60 rounded-lg" />
                <div className="h-4 w-3/4 bg-slate-100/40 rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Skeleton */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="h-10 w-48 bg-slate-200/60 rounded-xl mx-auto mb-4" />
            <div className="h-4 w-64 bg-slate-100/60 rounded-lg mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-slate-100 bg-white"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-slate-200/60 rounded-full flex-shrink-0" />
                  <div>
                    <div className="h-5 w-28 bg-slate-200/60 rounded-lg mb-2" />
                    <div className="h-4 w-20 bg-blue-100/60 rounded-lg" />
                  </div>
                </div>
                <div className="h-4 w-full bg-slate-100/60 rounded-lg mb-2" />
                <div className="h-4 w-3/4 bg-slate-100/40 rounded-lg" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
