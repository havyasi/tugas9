/**
 * Contact Page (Client Component)
 * 
 * Halaman kontak dengan form interaktif yang menggunakan:
 * - Server Action (submitContactForm) untuk menyimpan data ke Supabase
 * - useActionState untuk mengelola state form dan menampilkan feedback
 * - useFormStatus (via SubmitButton) untuk menampilkan loading state
 * - Zod validation feedback: menampilkan error per-field dari server
 */

"use client";

import { useActionState, useEffect, useState } from "react";
import { submitContactForm } from "@/app/actions";
import { SubmitButton } from "@/components/SubmitButton";

// Initial state untuk useActionState
const initialState = {
  success: false,
  message: "",
  errors: {},
};

export default function ContactPage() {
  // useActionState mengelola state form + menangani Server Action
  const [state, formAction, pending] = useActionState(submitContactForm, initialState);
  
  // State untuk notifikasi toast
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");

  // Tampilkan toast notification saat ada response dari server
  useEffect(() => {
    if (state.message) {
      setToastMessage(state.message);
      setToastType(state.success ? "success" : "error");
      setShowToast(true);

      // Auto-hide toast setelah 5 detik
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [state]);

  return (
    <>
      {/* ===== Toast Notification ===== */}
      {showToast && (
        <div className="fixed top-20 right-4 z-50 animate-fade-in-up">
          <div
            className={`flex items-center gap-3 px-5 py-4 rounded-xl shadow-2xl border backdrop-blur-sm max-w-sm ${
              toastType === "success"
                ? "bg-emerald-50/95 border-emerald-200 text-emerald-800"
                : "bg-red-50/95 border-red-200 text-red-800"
            }`}
          >
            <div className="text-2xl flex-shrink-0">
              {toastType === "success" ? "✅" : "❌"}
            </div>
            <p className="text-sm font-medium leading-snug">{toastMessage}</p>
            <button
              onClick={() => setShowToast(false)}
              className="ml-2 text-lg opacity-50 hover:opacity-100 transition-opacity flex-shrink-0"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* ===== Page Header ===== */}
      <section className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4">
            Hubungi <span className="gradient-text">Kami</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Punya pertanyaan atau ingin berdiskusi tentang proyek? Kami siap membantu.
          </p>
        </div>
      </section>

      {/* ===== Contact Content ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Info Kontak */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                Informasi Kontak
              </h2>
              <div className="space-y-6">
                {[
                  { icon: "📍", label: "Alamat", value: "Jl. Teknologi No. 42, Jakarta Selatan" },
                  { icon: "📧", label: "Email", value: "hello@vinixtech.com" },
                  { icon: "📞", label: "Telepon", value: "+62 21 1234 5678" },
                  { icon: "⏰", label: "Jam Kerja", value: "Senin - Jumat, 09:00 - 17:00 WIB" },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-xl flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">{item.label}</h3>
                      <p className="text-slate-600">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tambahan: Info bahwa data tersimpan di database */}
              <div className="mt-8 p-4 rounded-xl bg-blue-50/50 border border-blue-100">
                <div className="flex items-start gap-3">
                  <div className="text-xl">💾</div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">Data Tersimpan Aman</p>
                    <p className="text-xs text-slate-500 mt-1">
                      Pesan Anda disimpan secara aman di database kami dan akan segera kami tindak lanjuti.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Kontak dengan Server Action + Zod Validation */}
            <div className="p-8 rounded-2xl border border-slate-100 bg-white shadow-sm">
              {state.success ? (
                /* Tampilan Sukses setelah form berhasil dikirim */
                <div className="text-center py-12 animate-fade-in-up">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-100 flex items-center justify-center">
                    <svg className="w-10 h-10 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Terima Kasih! 🎉</h3>
                  <p className="text-slate-600 mb-6">
                    Pesan Anda telah berhasil dikirim dan tersimpan. <br />
                    Kami akan segera menghubungi Anda.
                  </p>
                  <button
                    onClick={() => window.location.reload()}
                    className="inline-flex items-center px-6 py-2.5 rounded-xl border-2 border-slate-200 text-slate-700 font-semibold hover:border-blue-300 hover:text-blue-700 transition-all duration-300 text-sm"
                  >
                    Kirim Pesan Lagi
                  </button>
                </div>
              ) : (
                /* Form Contact - menggunakan action={formAction} dari useActionState */
                <form action={formAction} className="space-y-5">
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Kirim Pesan</h2>

                  {/* General error message dari server */}
                  {state.message && !state.success && !state.errors?.name && !state.errors?.email && !state.errors?.subject && !state.errors?.message && (
                    <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm animate-fade-in">
                      {state.message}
                    </div>
                  )}

                  {/* Nama */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className={`w-full px-4 py-3 rounded-xl border ${
                        state.errors?.name 
                          ? "border-red-400 focus:border-red-500 focus:ring-red-500/20" 
                          : "border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
                      } focus:ring-2 outline-none transition-all text-sm bg-white`}
                      placeholder="Masukkan nama Anda"
                    />
                    {/* Zod per-field error feedback */}
                    {state.errors?.name && (
                      <p className="mt-1.5 text-xs text-red-500 animate-fade-in">
                        {state.errors.name[0]}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className={`w-full px-4 py-3 rounded-xl border ${
                        state.errors?.email 
                          ? "border-red-400 focus:border-red-500 focus:ring-red-500/20" 
                          : "border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
                      } focus:ring-2 outline-none transition-all text-sm bg-white`}
                      placeholder="email@contoh.com"
                    />
                    {state.errors?.email && (
                      <p className="mt-1.5 text-xs text-red-500 animate-fade-in">
                        {state.errors.email[0]}
                      </p>
                    )}
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Subjek
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      className={`w-full px-4 py-3 rounded-xl border ${
                        state.errors?.subject 
                          ? "border-red-400 focus:border-red-500 focus:ring-red-500/20" 
                          : "border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
                      } focus:ring-2 outline-none transition-all text-sm bg-white`}
                      placeholder="Subjek pesan"
                    />
                    {state.errors?.subject && (
                      <p className="mt-1.5 text-xs text-red-500 animate-fade-in">
                        {state.errors.subject[0]}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Pesan
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className={`w-full px-4 py-3 rounded-xl border ${
                        state.errors?.message 
                          ? "border-red-400 focus:border-red-500 focus:ring-red-500/20" 
                          : "border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
                      } focus:ring-2 outline-none transition-all text-sm resize-none bg-white`}
                      placeholder="Tuliskan pesan Anda..."
                    />
                    {state.errors?.message && (
                      <p className="mt-1.5 text-xs text-red-500 animate-fade-in">
                        {state.errors.message[0]}
                      </p>
                    )}
                  </div>

                  {/* Submit Button dengan useFormStatus */}
                  <SubmitButton pendingText="Mengirim Pesan...">
                    Kirim Pesan
                  </SubmitButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
