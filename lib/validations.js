/**
 * Zod Validation Schemas
 * 
 * Skema validasi menggunakan Zod untuk memastikan integritas data
 * pada setiap Server Action. Menggunakan .safeParse() untuk validasi
 * yang aman dan mengembalikan error yang terstruktur.
 */

import { z } from "zod";

/**
 * Schema validasi untuk Contact Form
 * 
 * Memvalidasi field: name, email, subject, message
 * Setiap field memiliki aturan validasi yang jelas dengan pesan error Bahasa Indonesia.
 */
export const ContactFormSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Nama harus diisi." })
    .min(2, { message: "Nama minimal 2 karakter." })
    .max(100, { message: "Nama maksimal 100 karakter." })
    .trim(),
  email: z
    .string()
    .min(1, { message: "Email harus diisi." })
    .email({ message: "Format email tidak valid." })
    .trim(),
  subject: z
    .string()
    .min(1, { message: "Subjek harus diisi." })
    .min(3, { message: "Subjek minimal 3 karakter." })
    .max(200, { message: "Subjek maksimal 200 karakter." })
    .trim(),
  message: z
    .string()
    .min(1, { message: "Pesan harus diisi." })
    .min(10, { message: "Pesan minimal 10 karakter." })
    .max(2000, { message: "Pesan maksimal 2000 karakter." })
    .trim(),
});

/**
 * Schema validasi untuk Newsletter Form
 * 
 * Memvalidasi field: email
 * Memastikan email yang dimasukkan valid sebelum disimpan ke database.
 */
export const NewsletterSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email harus diisi." })
    .email({ message: "Format email tidak valid." })
    .trim(),
});
