/**
 * Server Actions
 * 
 * Fungsi-fungsi asinkron yang berjalan di server untuk menangani
 * pengiriman data form Contact dan Newsletter ke Supabase.
 * 
 * Menggunakan directive "use server" agar fungsi dieksekusi di server side.
 * Validasi data menggunakan Zod dengan metode .safeParse() untuk
 * integritas data yang kuat dan feedback error yang terstruktur.
 */

"use server";

import { supabase } from "@/lib/supabase";
import { ContactFormSchema, NewsletterSchema } from "@/lib/validations";

/**
 * Server Action: Simpan data Contact Form ke Supabase
 * 
 * Menerima prevState (dari useActionState) dan FormData dari form.
 * Menggunakan Zod .safeParse() untuk validasi sebelum menyimpan ke database.
 * 
 * Tabel "contacts" harus memiliki kolom:
 * - id (uuid, primary key, default: gen_random_uuid())
 * - name (text)
 * - email (text)
 * - subject (text)
 * - message (text)
 * - created_at (timestamptz, default: now())
 */
export async function submitContactForm(prevState, formData) {
  // Ekstrak data dari FormData
  const rawData = {
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  };

  // Validasi menggunakan Zod .safeParse()
  const validatedFields = ContactFormSchema.safeParse(rawData);

  // Jika validasi gagal, kembalikan error per-field
  if (!validatedFields.success) {
    return {
      success: false,
      message: "Validasi gagal. Silakan periksa input Anda.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // Gunakan data yang sudah divalidasi & di-trim oleh Zod
  const { name, email, subject, message } = validatedFields.data;

  try {
    // Simpan ke Supabase tabel "contacts"
    const { error } = await supabase.from("contacts").insert([
      {
        name,
        email,
        subject,
        message,
      },
    ]);

    if (error) {
      console.error("Supabase error (contacts):", error);
      return {
        success: false,
        message: "Gagal mengirim pesan. Silakan coba lagi.",
        errors: {},
      };
    }

    return {
      success: true,
      message: "Pesan berhasil dikirim! Kami akan segera menghubungi Anda.",
      errors: {},
    };
  } catch (err) {
    console.error("Server error (contacts):", err);
    return {
      success: false,
      message: "Terjadi kesalahan server. Silakan coba lagi nanti.",
      errors: {},
    };
  }
}

/**
 * Server Action: Simpan data Newsletter Subscription ke Supabase
 * 
 * Menerima prevState (dari useActionState) dan FormData dari form.
 * Menggunakan Zod .safeParse() untuk validasi email sebelum menyimpan.
 * 
 * Tabel "newsletter" harus memiliki kolom:
 * - id (uuid, primary key, default: gen_random_uuid())
 * - email (text, unique)
 * - created_at (timestamptz, default: now())
 */
export async function subscribeNewsletter(prevState, formData) {
  const rawData = {
    email: formData.get("email"),
  };

  // Validasi menggunakan Zod .safeParse()
  const validatedFields = NewsletterSchema.safeParse(rawData);

  // Jika validasi gagal, kembalikan error per-field
  if (!validatedFields.success) {
    const fieldErrors = validatedFields.error.flatten().fieldErrors;
    return {
      success: false,
      message: fieldErrors.email?.[0] || "Format email tidak valid.",
      errors: fieldErrors,
    };
  }

  const { email } = validatedFields.data;

  try {
    // Simpan ke Supabase tabel "newsletter"
    const { error } = await supabase.from("newsletter").insert([
      {
        email,
      },
    ]);

    if (error) {
      // Handle duplicate email (unique constraint)
      if (error.code === "23505") {
        return {
          success: false,
          message: "Email ini sudah terdaftar di newsletter kami.",
          errors: {},
        };
      }

      console.error("Supabase error (newsletter):", error);
      return {
        success: false,
        message: "Gagal berlangganan. Silakan coba lagi.",
        errors: {},
      };
    }

    return {
      success: true,
      message: "Berhasil berlangganan newsletter! 🎉",
      errors: {},
    };
  } catch (err) {
    console.error("Server error (newsletter):", err);
    return {
      success: false,
      message: "Terjadi kesalahan server. Silakan coba lagi nanti.",
      errors: {},
    };
  }
}
