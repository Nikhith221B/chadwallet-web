import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AuthButton } from "@/components/auth/AuthButton";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function TradingPageHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-13 max-w-[1600px] items-center justify-between gap-3 px-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs text-zinc-400 transition hover:text-white sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back</span>
          </Link>
          <Link href="/" className="hidden shrink-0 sm:block">
            <BrandLogo size="sm" />
          </Link>
          <nav className="hidden items-center gap-2 sm:flex">
            <Link
              href="/"
              className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-zinc-400 transition hover:text-white"
            >
              Home
            </Link>
            <span className="rounded-full border border-[#39ff14]/40 bg-[#39ff14]/10 px-2.5 py-1 text-[11px] font-semibold text-[#39ff14]">
              Trade
            </span>
          </nav>
        </div>
        <AuthButton compact />
      </div>
    </header>
  );
}
