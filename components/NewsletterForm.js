/**
 * Newsletter Form Component (Client Component)
 * 
 * Komponen form newsletter yang menggunakan:
 * - Server Action (subscribeNewsletter) untuk menyimpan email ke Supabase
 * - useActionState untuk mengelola state dan feedback
 * - useFormStatus (via NewsletterSubmitButton) untuk loading state
 * - useOptimistic untuk memberikan feedback instan (optimistic update)
 * 
 * Dipisah menjadi Client Component karena Footer adalah Server Component.
 */

"use client";

import { useActionState, useEffect, useRef, useOptimistic, useTransition } from "react";
import { subscribeNewsletter } from "@/app/actions";
import { NewsletterSubmitButton } from "@/components/SubmitButton";

const initialState = {
  success: false,
  message: "",
  errors: {},
};

export default function NewsletterForm() {
  const [state, formAction] = useActionState(subscribeNewsletter, initialState);
  const formRef = useRef(null);

  /**
   * useOptimistic Hook
   * 
   * Memberikan feedback visual instan kepada pengguna
   * sebelum respons server diterima. Ini membuat UI terasa
   * responsif dan "instan" tanpa menunggu round-trip ke server.
   */
  const [optimisticMessage, setOptimisticMessage] = useOptimistic(
    state.message,
    (currentMessage, newMessage) => newMessage
  );

  const [isPending, startTransition] = useTransition();

  // Reset form setelah berhasil subscribe
  useEffect(() => {
    if (state.success && formRef.current) {
      formRef.current.reset();
    }
  }, [state]);

  /**
   * Handler untuk submit form dengan optimistic update.
   * Menampilkan pesan "Mendaftarkan email..." secara instan
   * sebelum server merespons.
   */
  const handleSubmit = (formData) => {
    startTransition(() => {
      // Set pesan optimistis secara instan
      setOptimisticMessage("Mendaftarkan email Anda... ⏳");
    });
    // Jalankan server action
    formAction(formData);
  };

  // Tentukan pesan yang ditampilkan (optimistic atau actual)
  const displayMessage = optimisticMessage || state.message;

  return (
    <div>
      <form ref={formRef} action={handleSubmit} className="flex gap-2">
        <input
          type="email"
          name="email"
          required
          placeholder="Masukkan email Anda"
          className="flex-1 min-w-0 px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-400 text-sm focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 outline-none transition-all"
        />
        <NewsletterSubmitButton />
      </form>

      {/* Feedback Message (Optimistic + Actual) */}
      {displayMessage && (
        <p
          className={`mt-3 text-sm font-medium animate-fade-in ${
            state.success
              ? "text-emerald-400"
              : isPending
              ? "text-cyan-400"
              : "text-red-400"
          }`}
        >
          {displayMessage}
        </p>
      )}
    </div>
  );
}
