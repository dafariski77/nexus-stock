import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/landing/logo";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-100 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <Logo />
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="#features"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
          >
            Fitur
          </Link>
          <Link
            href="#testimonials"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
          >
            Testimoni
          </Link>
          <Link
            href="#pricing"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
          >
            Harga
          </Link>
          <Link
            href="#contact"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
          >
            Kontak
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="ghost" className="text-zinc-600 hover:text-zinc-950">
            Masuk
          </Button>
          <Button className="bg-emerald-600 text-white hover:bg-emerald-700 rounded-lg">
            Mulai Sekarang
          </Button>
        </div>
      </div>
    </header>
  );
}
