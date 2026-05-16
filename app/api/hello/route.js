/**
 * API Route Handler - Hello Endpoint
 * 
 * Endpoint API sederhana menggunakan Route Handler di Next.js App Router.
 * Dapat diakses melalui GET request ke /api/hello.
 * 
 * Contoh penggunaan Route Handler sesuai materi kuliah.
 */

import { NextResponse } from "next/server";

/**
 * GET /api/hello
 * Mengembalikan pesan sapaan dalam format JSON.
 */
export async function GET() {
  return NextResponse.json({
    message: "Halo dari VinixTech API! 👋",
    company: "VinixTech",
    timestamp: new Date().toISOString(),
    status: "success",
  });
}
