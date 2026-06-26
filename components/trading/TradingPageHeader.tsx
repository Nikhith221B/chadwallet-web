import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AuthButton } from "@/components/auth/AuthButton";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function TradingPageHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-3 px-4">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back</span>
          </Link>
          <Link href="/" className="hidden shrink-0 sm:block">
            <BrandLogo size="sm" />
          </Link>
        </div>
        <AuthButton compact />
      </div>
    </header>
  );
}
