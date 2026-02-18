"use client";

import { Mail, MapPin, Phone } from "lucide-react";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 bg-white font-plus-jakarta border-t border-zinc-100"
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-950 mb-6">
              Butuh Bantuan Lebih Lanjut?
            </h2>
            <p className="text-zinc-600 mb-10 text-lg leading-relaxed">
              Tim support kami siap membantu Anda Senin - Jumat, 09:00 - 17:00
              WIB. Jangan ragu untuk menghubungi kami jika Anda memiliki
              pertanyaan spesifik mengenai kebutuhan enterprise.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 mb-1">Email Kami</h4>
                  <a
                    href="mailto:support@nexusstock.id"
                    className="text-zinc-600 hover:text-emerald-600 transition-colors"
                  >
                    support@nexusstock.id
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 mb-1">
                    Telepon / WhatsApp
                  </h4>
                  <a
                    href="tel:+6281234567890"
                    className="text-zinc-600 hover:text-emerald-600 transition-colors"
                  >
                    +62 812 3456 7890
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 mb-1">Kantor Pusat</h4>
                  <p className="text-zinc-600">
                    Gedung Cyber 2, Lantai 15
                    <br />
                    Jl. H.R. Rasuna Said Blok X-5
                    <br />
                    Jakarta Selatan, 12950
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Simple Form or Visual */}
          <div className="bg-zinc-50 rounded-3xl p-8 border border-zinc-100">
            <form className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-zinc-700 mb-1"
                >
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full rounded-xl border-zinc-200 bg-white px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all placeholder:text-zinc-400 text-zinc-900"
                  placeholder="Contoh: Budi Santoso"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-zinc-700 mb-1"
                >
                  Alamat Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full rounded-xl border-zinc-200 bg-white px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all placeholder:text-zinc-400 text-zinc-900"
                  placeholder="budi@perusahaan.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-zinc-700 mb-1"
                >
                  Pesan / Pertanyaan
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full rounded-xl border-zinc-200 bg-white px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all placeholder:text-zinc-400 resiz-none text-zinc-900"
                  placeholder="Ceritakan kebutuhan inventaris Anda..."
                ></textarea>
              </div>
              <button
                type="button"
                className="w-full bg-emerald-600 text-white font-medium rounded-xl h-12 hover:bg-emerald-700 transition-colors"
              >
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
