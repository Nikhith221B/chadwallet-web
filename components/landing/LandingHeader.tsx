import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { AuthButton } from "@/components/auth/AuthButton";
import { LandingMobileNav } from "@/components/landing/LandingMobileNav";

export function LandingHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]/80 backdrop-blur-xl">
      <div className="relative mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center">
          <BrandLogo size="sm" priority />
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
          <a href="#trending" className="transition hover:text-white">
            Trending
          </a>
          <a href="#showcase" className="transition hover:text-white">
            App
          </a>
          <a href="#download" className="transition hover:text-white">
            Download
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#trending"
            className="hidden rounded-full bg-[#39ff14] px-3 py-1.5 text-xs font-semibold text-black transition hover:bg-[#2ee010] sm:inline-flex"
          >
            Start trading
          </a>
          <LandingMobileNav />
          <AuthButton compact />
        </div>
      </div>
    </header>
  );
}
