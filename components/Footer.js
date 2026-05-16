/**
 * Footer Component (Server Component)
 * 
 * Komponen footer global yang ditampilkan di semua halaman.
 * Berisi informasi perusahaan, navigasi tambahan, form newsletter,
 * dan hak cipta.
 * 
 * Newsletter form menggunakan Client Component terpisah (NewsletterForm)
 * karena membutuhkan interaktivitas (useActionState, useFormStatus).
 */

import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";

// Daftar link navigasi footer
const footerLinks = {
  perusahaan: [
    { href: "/about", label: "Tentang Kami" },
    { href: "/services", label: "Layanan" },
    { href: "/contact", label: "Kontak" },
  ],
  layanan: [
    { href: "/services", label: "Web Development" },
    { href: "/services", label: "Mobile App" },
    { href: "/services", label: "UI/UX Design" },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold text-lg">
                V
              </div>
              <span className="text-xl font-bold text-white">
                Vinix<span className="text-cyan-400">Tech</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Solusi digital terpercaya untuk membantu bisnis Anda berkembang
              di era transformasi digital.
            </p>
          </div>

          {/* Perusahaan Column */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Perusahaan
            </h3>
            <ul className="space-y-3">
              {footerLinks.perusahaan.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Layanan Column */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Layanan
            </h3>
            <ul className="space-y-3">
              {footerLinks.layanan.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Newsletter
            </h3>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Dapatkan update terbaru tentang teknologi dan layanan kami langsung di inbox Anda.
            </p>
            {/* Client Component untuk Newsletter Form */}
            <NewsletterForm />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <p className="text-sm text-slate-500 text-center">
            &copy; {currentYear} VinixTech. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
