"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function CTASection() {
  return (
    <section className="py-24 font-plus-jakarta relative overflow-hidden">
      {/* Background with Gradient */}
      <div className="absolute inset-0 bg-zinc-900 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 opacity-80" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px]" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-teal-500/10 rounded-full blur-[80px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
            Siap Mengubah Cara Anda Mengelola Inventaris?
          </h2>
          <p className="text-lg text-zinc-300 mb-10 leading-relaxed">
            Bergabunglah dengan ribuan bisnis yang telah beralih ke NexusStock.
            Tingkatkan efisiensi, kurangi kerugian stok, dan fokus pada
            pertumbuhan.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl h-12 px-8 font-medium shadow-lg hover:shadow-emerald-500/20 transition-all"
            >
              Mulai Sekarang - Gratis
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto bg-transparent border-zinc-700 text-white hover:bg-zinc-800 hover:text-white rounded-xl h-12 px-8"
            >
              Hubungi Penjualan
            </Button>
          </div>

          <p className="mt-6 text-sm text-zinc-500">
            Tidak perlu kartu kredit. Batalkan kapan saja.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
