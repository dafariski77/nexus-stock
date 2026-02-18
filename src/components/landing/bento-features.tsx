"use client";

import { Box, ShieldCheck, History, AlertTriangle } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export function BentoFeatures() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="features" className="py-24 bg-white font-plus-jakarta">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-950">
            Didesain untuk Skala Besar
          </h2>
          <p className="mt-4 text-zinc-500">
            Fitur enterprise yang membantu bisnis Anda tumbuh lebih cepat.
          </p>
        </div>

        {/* Grid Container */}
        {/* Grid Container */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-auto md:h-[600px]"
        >
          {/* Card 1: Multi-Warehouse (Large) */}
          <motion.div
            variants={item}
            className="md:col-span-2 md:row-span-2 bg-zinc-50 rounded-3xl p-8 border border-zinc-100 flex flex-col justify-between group hover:border-emerald-200/60 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-emerald-500/5 transition-all duration-300 overflow-hidden relative"
          >
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 border border-zinc-50">
                <Box className="text-emerald-600" />
              </div>
              <h3 className="text-2xl font-bold text-zinc-900">
                Sinkronisasi Multi-Gudang
              </h3>
              <p className="mt-2 text-zinc-600">
                Kelola stok di berbagai lokasi secara real-time. Pindahkan
                barang antar gudang dengan mudah dan akurat.
              </p>
            </div>

            {/* Visual Decoration */}
            <div className="mt-8 relative h-48 w-full">
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-50 via-zinc-50/50 to-transparent z-10" />
              <div className="absolute bottom-0 left-0 right-0 top-0 flex items-center justify-center">
                <Image
                  src="/features/multi-warehouse.svg"
                  alt="Multi Warehouse Illustration"
                  width={400}
                  height={300}
                  className="object-contain opacity-80 group-hover:opacity-100 transition-opacity group-hover:scale-105 duration-500"
                />
              </div>
            </div>
          </motion.div>

          {/* Card 2: Low Stock Alert (Small) */}
          <motion.div
            variants={item}
            className="bg-amber-50 rounded-3xl p-8 border border-amber-100 flex flex-col justify-between relative overflow-hidden group hover:shadow-[0_8px_30px_rgb(251,191,36,0.1)] transition-all duration-300"
          >
            <div className="relative z-10">
              <AlertTriangle className="text-amber-600 w-8 h-8 mb-4" />
              <h3 className="text-xl font-bold text-zinc-900">
                Peringatan Stok
              </h3>
              <p className="mt-1 text-sm text-zinc-600">
                Notifikasi otomatis saat stok menipis. Jangan sampai kehabisan
                barang.
              </p>
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 opacity-20 group-hover:opacity-40 transition-opacity">
              <Image
                src="/features/smart-alert.svg"
                alt="Alert"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>

          {/* Card 3: RBAC (Small) */}
          <motion.div
            variants={item}
            className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800 flex flex-col justify-between text-white relative overflow-hidden group hover:border-zinc-700 hover:shadow-xl transition-all duration-300"
          >
            <div className="relative z-10">
              <ShieldCheck className="text-emerald-400 w-8 h-8 mb-4" />
              <h3 className="text-xl font-bold">Akses Berjenjang</h3>
              <p className="mt-1 text-sm text-zinc-400">
                Kontrol penuh siapa yang bisa melihat dan mengubah data. Aman &
                terpercaya.
              </p>
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 opacity-10 group-hover:opacity-20 transition-opacity">
              <Image
                src="/features/rbac.svg"
                alt="RBAC"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>

          {/* Card 4: Ledger History (Wide) */}
          <motion.div
            variants={item}
            className="md:col-span-2 bg-zinc-50 rounded-3xl p-8 border border-zinc-100 flex items-center gap-8 group hover:border-emerald-200/60 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-emerald-500/5 transition-all duration-300 overflow-hidden relative"
          >
            <div className="flex-1 relative z-10">
              <History className="text-zinc-400 w-8 h-8 mb-4" />
              <h3 className="text-xl font-bold text-zinc-900">
                Riwayat Transaksi Lengkap
              </h3>
              <p className="mt-1 text-sm text-zinc-600">
                Setiap mutasi tercatat permanen. Audit trail yang transparan
                memudahkan pelacakan.
              </p>
            </div>
            <div className="hidden sm:block w-48 h-32 relative opacity-80 group-hover:opacity-100 transition-opacity group-hover:scale-105 duration-300">
              <Image
                src="/features/ledger.svg"
                alt="Ledger Illustration"
                fill
                className="object-contain drop-shadow-md"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
