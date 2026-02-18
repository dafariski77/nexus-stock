"use client";

import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "NexusStock mengubah cara kami melacak inventaris. Sinkronisasi multi-gudang sangat membantu logistik kami.",
    author: "Sarah J.",
    role: "Manajer Operasional",
    company: "Logistics Pro",
    initials: "SJ",
    color: "bg-orange-100 text-orange-600",
  },
  {
    quote:
      "Akhirnya, sistem yang cukup intuitif untuk staf gudang tetapi cukup kuat untuk akuntan kami. Sangat direkomendasikan.",
    author: "Michael Chen",
    role: "CEO",
    company: "TechRetail",
    initials: "MC",
    color: "bg-blue-100 text-blue-600",
  },
  {
    quote:
      "Peringatan real-time menyelamatkan kami dari kehabisan stok berkali-kali selama musim liburan.",
    author: "Amelia R.",
    role: "Kepala Inventaris",
    company: "FashionHub",
    initials: "AR",
    color: "bg-purple-100 text-purple-600",
  },
  {
    quote:
      "Sistem yang sangat efisien dan mudah digunakan. Dukungan pelanggan juga sangat responsif.",
    author: "Budi Santoso",
    role: "Pemilik Toko",
    company: "Elektronik Jaya",
    initials: "BS",
    color: "bg-emerald-100 text-emerald-600",
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
    setIsAutoPlaying(false);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  return (
    <section
      id="testimonials"
      className="py-24 bg-zinc-50 font-plus-jakarta overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-950">
            Dipercaya oleh Bisnis Modern
          </h2>
          <p className="mt-4 text-zinc-500">
            Bergabunglah dengan ratusan perusahaan yang mengoptimalkan rantai
            pasok mereka dengan NexusStock.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-4xl mx-auto"
        >
          {/* Carousel Container */}
          <div className="overflow-hidden relative min-h-[300px] flex items-center">
            <div
              className="flex transition-transform duration-500 ease-in-out w-full"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((t, i) => (
                <div key={i} className="w-full flex-shrink-0 px-4">
                  <div className="bg-white p-8 md:p-12 rounded-3xl border border-zinc-100 shadow-sm flex flex-col items-center text-center">
                    <Quote className="w-12 h-12 text-emerald-100 mb-6" />
                    <p className="text-xl md:text-2xl text-zinc-800 font-medium leading-relaxed mb-8">
                      &quot;{t.quote}&quot;
                    </p>
                    <div className="flex items-center gap-4">
                      <div
                        className={cn(
                          "w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold",
                          t.color
                        )}
                      >
                        {t.initials}
                      </div>
                      <div className="text-left">
                        <h4 className="font-bold text-zinc-900">{t.author}</h4>
                        <p className="text-sm text-zinc-500">
                          {t.role}, {t.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full h-10 w-10 border-zinc-200 hover:bg-white hover:border-emerald-500 hover:text-emerald-600 transition-colors"
              onClick={prevSlide}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={cn(
                    "w-2 h-2 rounded-full transition-all duration-300",
                    i === currentIndex ? "w-8 bg-emerald-500" : "bg-zinc-300"
                  )}
                  onClick={() => {
                    setCurrentIndex(i);
                    setIsAutoPlaying(false);
                  }}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full h-10 w-10 border-zinc-200 hover:bg-white hover:border-emerald-500 hover:text-emerald-600 transition-colors"
              onClick={() => {
                nextSlide();
                setIsAutoPlaying(false);
              }}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
