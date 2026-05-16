/**
 * Proxy (formerly Middleware) - Next.js 16
 * 
 * File ini menggantikan middleware.ts sesuai konvensi Next.js 16.
 * Melindungi rute sensitif (khususnya /dashboard/:path*) 
 * agar tidak bisa diakses tanpa otentikasi.
 * 
 * Menggunakan NextResponse untuk mengecek session cookie
 * dan melakukan redirect jika tidak valid.
 */

import { NextResponse } from "next/server";

// Daftar rute yang memerlukan otentikasi
const protectedRoutes = ["/dashboard"];

// Daftar rute publik (tidak perlu otentikasi)
const publicRoutes = ["/", "/about", "/services", "/contact", "/team", "/login"];

export function proxy(request) {
  const { pathname } = request.nextUrl;

  // Cek apakah rute saat ini adalah rute yang dilindungi
  const isProtectedRoute = protectedRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (isProtectedRoute) {
    // Cek keberadaan session cookie
    const sessionCookie = request.cookies.get("session");

    // Jika tidak ada session cookie atau nilainya kosong, redirect ke halaman login/home
    if (!sessionCookie || !sessionCookie.value) {
      // Buat URL redirect ke halaman utama dengan pesan
      const loginUrl = new URL("/", request.url);
      loginUrl.searchParams.set("message", "unauthorized");
      loginUrl.searchParams.set("callbackUrl", pathname);

      return NextResponse.redirect(loginUrl);
    }
  }

  // Lanjutkan request jika rute publik atau sudah terautentikasi
  return NextResponse.next();
}

// Konfigurasi matcher: jalankan proxy hanya pada rute tertentu
// Mengecualikan file statis, API routes, dan aset Next.js
export const config = {
  matcher: [
    /*
     * Match semua rute kecuali:
     * - api (API routes)
     * - _next/static (file statis)
     * - _next/image (optimisasi gambar)
     * - favicon.ico, sitemap.xml, robots.txt (file metadata)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
