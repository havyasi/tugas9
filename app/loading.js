/**
 * Global Loading UI (Root Level)
 * 
 * Skeleton UI yang ditampilkan secara otomatis saat transisi antar rute.
 * Menggunakan konvensi file loading.js untuk mengaktifkan
 * React Suspense boundary otomatis.
 * 
 * Tampilan skeleton yang premium dan konsisten dengan desain VinixTech.
 */

export default function Loading() {
  return (
    <div className="animate-pulse">
      {/* Hero Skeleton */}
      <section className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge skeleton */}
          <div className="inline-flex mx-auto mb-6">
            <div className="h-8 w-48 bg-blue-100/60 rounded-full" />
          </div>
          {/* Title skeleton */}
          <div className="h-12 w-3/4 max-w-lg bg-slate-200/60 rounded-xl mx-auto mb-6" />
          {/* Subtitle skeleton */}
          <div className="h-5 w-2/3 max-w-md bg-slate-100/80 rounded-lg mx-auto mb-3" />
          <div className="h-5 w-1/2 max-w-sm bg-slate-100/60 rounded-lg mx-auto mb-10" />
          {/* Button skeletons */}
          <div className="flex justify-center gap-4">
            <div className="h-12 w-40 bg-blue-200/40 rounded-xl" />
            <div className="h-12 w-36 bg-slate-200/40 rounded-xl" />
          </div>
        </div>
      </section>

      {/* Content Cards Skeleton */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section title skeleton */}
          <div className="text-center mb-14">
            <div className="h-10 w-80 bg-slate-200/60 rounded-xl mx-auto mb-4" />
            <div className="h-4 w-64 bg-slate-100/60 rounded-lg mx-auto" />
          </div>

          {/* Cards grid skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="p-8 rounded-2xl border border-slate-100 bg-white"
              >
                <div className="w-14 h-14 bg-slate-200/60 rounded-xl mb-5" />
                <div className="h-6 w-3/4 bg-slate-200/60 rounded-lg mb-3" />
                <div className="h-4 w-full bg-slate-100/60 rounded-lg mb-2" />
                <div className="h-4 w-5/6 bg-slate-100/40 rounded-lg" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
