import Link from "next/link";
import { ArrowRight, Sparkles, Zap } from "lucide-react";
import { BRAND_ASSETS } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#39ff14]/10 blur-[120px]" />
        <div className="absolute -right-20 top-40 h-64 w-64 rounded-full bg-emerald-500/10 blur-[80px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="text-center lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#39ff14]/30 bg-[#39ff14]/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#39ff14]">
            <Sparkles className="h-4 w-4" />
            NOW AVAILABLE ON WEB
          </div>

          <h1 className="fomo-display text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            where traders become{" "}
            <span className="bg-gradient-to-r from-[#39ff14] to-emerald-300 bg-clip-text text-transparent">
              legends.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg lg:mx-0">
            ChadWallet brings social-first Solana trading to web. Start fast, follow the heat, and stay synced across devices.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <Link
              href="#trending"
              className="inline-flex items-center gap-2 rounded-full bg-[#39ff14] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#2ee010]"
            >
              <Zap className="h-4 w-4" />
              Start trading
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#download"
              className="inline-flex items-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#39ff14]/50"
            >
              Download app
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-md">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#39ff14]/20 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900/50 shadow-2xl shadow-[#39ff14]/5">
            <video
              src={BRAND_ASSETS.video}
              autoPlay
              muted
              loop
              playsInline
              className="aspect-[9/16] w-full object-cover"
              poster={BRAND_ASSETS.appStore.splash}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
