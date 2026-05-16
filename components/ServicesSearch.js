/**
 * Services Search Filter Component (Client Component)
 * 
 * Komponen filter/pencarian layanan yang menggunakan:
 * - useSearchParams untuk membaca parameter pencarian dari URL
 * - usePathname untuk mendapatkan path saat ini
 * - useRouter untuk melakukan navigasi dengan parameter yang diperbarui
 * 
 * URL menjadi Source of Truth: hasil filter/pencarian tetap
 * persisten di URL meski halaman di-refresh.
 */

"use client";

import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useCallback } from "react";

export default function ServicesSearch() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  // Ambil query saat ini dari URL
  const currentQuery = searchParams.get("q") || "";
  const currentCategory = searchParams.get("category") || "all";

  // Kategori yang tersedia
  const categories = [
    { value: "all", label: "Semua" },
    { value: "web", label: "Web" },
    { value: "mobile", label: "Mobile" },
    { value: "design", label: "Design" },
    { value: "cloud", label: "Cloud" },
    { value: "data", label: "Data" },
    { value: "security", label: "Security" },
  ];

  /**
   * Buat URL baru dengan parameter pencarian yang diperbarui.
   * URL adalah Single Source of Truth - semua state filter
   * disimpan di URL agar persisten saat refresh.
   */
  const createQueryString = useCallback(
    (name, value) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(name, value);
      } else {
        params.delete(name);
      }
      return params.toString();
    },
    [searchParams]
  );

  // Handler untuk pencarian teks
  const handleSearch = (term) => {
    const queryString = createQueryString("q", term);
    router.push(`${pathname}?${queryString}`, { scroll: false });
  };

  // Handler untuk filter kategori
  const handleCategoryChange = (category) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category && category !== "all") {
      params.set("category", category);
    } else {
      params.delete("category");
    }
    // Hapus query search saat ganti kategori agar lebih bersih
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="max-w-3xl mx-auto mb-12">
      {/* Search Input */}
      <div className="relative mb-4">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg
            className="w-5 h-5 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <input
          id="services-search"
          type="text"
          placeholder="Cari layanan... (contoh: Web, Mobile, Cloud)"
          defaultValue={currentQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm bg-white shadow-sm"
        />
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => handleCategoryChange(cat.value)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              currentCategory === cat.value ||
              (cat.value === "all" && !searchParams.get("category"))
                ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-800"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Active Filters Info */}
      {(currentQuery || (currentCategory && currentCategory !== "all")) && (
        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-slate-500 animate-fade-in">
          <span>Filter aktif:</span>
          {currentQuery && (
            <span className="px-2 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-medium">
              &quot;{currentQuery}&quot;
            </span>
          )}
          {currentCategory && currentCategory !== "all" && (
            <span className="px-2 py-1 rounded-lg bg-cyan-50 text-cyan-700 text-xs font-medium">
              {categories.find((c) => c.value === currentCategory)?.label}
            </span>
          )}
          <button
            onClick={() => router.push(pathname, { scroll: false })}
            className="text-red-400 hover:text-red-600 text-xs underline"
          >
            Hapus semua
          </button>
        </div>
      )}
    </div>
  );
}
