/**
 * Supabase Client Configuration
 * 
 * Konfigurasi koneksi ke Supabase menggunakan environment variables.
 * File ini membuat instance Supabase client yang bisa digunakan
 * di seluruh aplikasi (Server Actions & Client Components).
 */

import { createClient } from "@supabase/supabase-js";

// Ambil konfigurasi dari environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Validasi bahwa environment variables sudah di-set
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing Supabase environment variables. " +
    "Pastikan NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY " +
    "sudah diatur di file .env.local"
  );
}

// Buat dan export Supabase client instance
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
