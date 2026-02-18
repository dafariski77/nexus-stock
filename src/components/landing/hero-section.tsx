"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden font-plus-jakarta bg-zinc-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            {/* Badge */}
            <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-emerald-100 text-emerald-700 mb-6 inline-block">
              v4.0 is now live — Experience the speed
            </span>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-zinc-950 max-w-4xl leading-[1.1]">
              Management inventaris{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-zinc-800 via-zinc-600 to-emerald-700 animate-gradient">
                tanpa celah.
              </span>
            </h1>

            {/* Sub */}
            <p className="mt-8 text-lg text-zinc-600 max-w-2xl leading-relaxed">
              NexusStock memberikan visibilitas penuh pada rantai pasok Anda.
              Dari mutasi gudang hingga audit ledger, semuanya dalam satu dasbor
              modern.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-emerald-600 text-white hover:bg-emerald-700 px-8 h-12 rounded-xl shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/40 transition-all"
              >
                Mulai Sekarang
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-8 h-12 rounded-xl border-zinc-200"
              >
                Lihat Demo
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Floating Image Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-20 relative rounded-2xl border border-zinc-200 bg-white/50 p-2 shadow-2xl overflow-hidden"
        >
          <div className="relative rounded-xl border border-zinc-100 bg-zinc-50 aspect-video flex items-center justify-center overflow-hidden">
            <Image
              src="/dashboard-mockup.svg"
              alt="NexusStock Dashboard Preview"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
