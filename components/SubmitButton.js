/**
 * SubmitButton Component (Client Component)
 * 
 * Komponen tombol submit yang menggunakan useFormStatus dari React DOM
 * untuk menampilkan state loading saat form sedang diproses.
 * 
 * Harus digunakan di dalam <form> yang memiliki action Server Action.
 */

"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton({ children = "Kirim", pendingText = "Mengirim...", className = "" }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-md transition-all duration-300 text-sm relative overflow-hidden ${
        pending
          ? "opacity-70 cursor-not-allowed"
          : "hover:shadow-lg hover:from-blue-700 hover:to-cyan-600"
      } ${className}`}
    >
      {pending ? (
        <span className="inline-flex items-center gap-2">
          {/* Spinner Animation */}
          <svg
            className="animate-spin h-4 w-4 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          {pendingText}
        </span>
      ) : (
        children
      )}
    </button>
  );
}

/**
 * NewsletterSubmitButton Component
 * 
 * Variasi tombol submit khusus untuk form newsletter
 * dengan style yang berbeda (lebih kecil, tanpa full-width).
 */
export function NewsletterSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-sm font-semibold shadow-md transition-all duration-300 whitespace-nowrap ${
        pending
          ? "opacity-70 cursor-not-allowed"
          : "hover:shadow-lg hover:from-blue-600 hover:to-cyan-500"
      }`}
    >
      {pending ? (
        <span className="inline-flex items-center gap-1.5">
          <svg
            className="animate-spin h-3.5 w-3.5 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          Loading...
        </span>
      ) : (
        "Subscribe"
      )}
    </button>
  );
}
