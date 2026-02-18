"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

const pricingPlans = [
  {
    name: "Starter",
    description: "Sempurna untuk bisnis kecil yang baru memulai.",
    price: { monthly: 0, yearly: 0 },
    features: [
      "Hingga 1,000 SKU item",
      "1 Lokasi Gudang",
      "Pelacakan inventaris dasar",
      "Dukungan Email",
      "1 Akun Pengguna",
    ],
    cta: "Mulai Gratis",
    popular: false,
  },
  {
    name: "Professional",
    description: "Untuk bisnis berkembang dengan banyak lokasi.",
    price: { monthly: 750000, yearly: 7200000 }, // ~20% off yearly
    features: [
      "Unlimited SKU item",
      "Hingga 5 Lokasi Gudang",
      "Laporan & Analitik Lanjutan",
      "Peringatan Stok Rendah",
      "Dukungan Email Prioritas",
      "5 Akun Pengguna",
    ],
    cta: "Coba Gratis",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "Solusi kustom untuk operasi skala besar.",
    price: { monthly: 2900000, yearly: 29000000 },
    features: [
      "Lokasi Gudang Unlimited",
      "Integrasi Kustom (ERP/POS)",
      "Manajer Akun Dedikasi",
      "Jaminan SLA & Uptime",
      "SSO & Keamanan Tingkat Lanjut",
      "Akun Pengguna Unlimited",
    ],
    cta: "Hubungi Penjualan",
    popular: false,
  },
];

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  const formatCurrency = (amount: number) => {
    if (amount === 0) return "0";
    // Use a deterministic formatter to avoid SSR/client hydration mismatches
    // caused by Intl.NumberFormat producing different output in Node.js vs browser.
    return "Rp" + amount.toLocaleString("id-ID");
  };

  return (
    <section id="pricing" className="py-24 bg-zinc-50 font-plus-jakarta">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-950">
            Harga Simpel & Transparan
          </h2>
          <p className="mt-4 text-zinc-500">
            Pilih paket yang sesuai dengan kebutuhan bisnis Anda. Tanpa biaya
            tersembunyi.
          </p>

          <div className="mt-8 flex items-center justify-center gap-4">
            <span
              className={cn(
                "text-sm font-medium transition-colors",
                !isYearly ? "text-zinc-950" : "text-zinc-500"
              )}
            >
              Bulanan
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={cn(
                "relative h-6 w-11 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2",
                isYearly ? "bg-emerald-600" : "bg-zinc-200"
              )}
            >
              <span
                className={cn(
                  "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                  isYearly ? "translate-x-6" : "translate-x-1"
                )}
              />
            </button>
            <span
              className={cn(
                "text-sm font-medium transition-colors",
                isYearly ? "text-zinc-950" : "text-zinc-500"
              )}
            >
              Tahunan{" "}
              <span className="text-emerald-600 font-bold">(Hemat 20%)</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative rounded-3xl p-8 bg-white border flex flex-col",
                plan.popular
                  ? "border-emerald-500 shadow-xl scale-105 z-10"
                  : "border-zinc-200 shadow-sm hover:border-emerald-200 transition-colors"
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Paling Populer
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-lg font-bold text-zinc-900">{plan.name}</h3>
                <p className="mt-2 text-sm text-zinc-500 min-h-[40px]">
                  {plan.description}
                </p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-zinc-900">
                    {isYearly
                      ? formatCurrency(Math.round(plan.price.yearly / 12))
                      : formatCurrency(plan.price.monthly)}
                  </span>
                  <span className="text-zinc-500">/bln</span>
                </div>
                {isYearly && plan.price.yearly > 0 && (
                  <p className="text-xs text-emerald-600 mt-1">
                    Ditagih {formatCurrency(plan.price.yearly)} per tahun
                  </p>
                )}
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-emerald-500 shrink-0" />
                    <span className="text-sm text-zinc-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={cn(
                  "w-full rounded-xl h-12",
                  plan.popular
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                    : undefined
                )}
                variant={plan.popular ? "default" : "outline"}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
