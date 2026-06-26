"use client";

import { useState } from "react";
import { SafeImage } from "@/components/ui/SafeImage";
import { BRAND_ASSETS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const screenshots = [
  { src: BRAND_ASSETS.appStore.discover, label: "Discover" },
  { src: BRAND_ASSETS.appStore.search, label: "Search" },
  { src: BRAND_ASSETS.appStore.token, label: "Token" },
  { src: BRAND_ASSETS.appStore.portfolio, label: "Portfolio" },
  { src: BRAND_ASSETS.appStore.deposit, label: "Deposit" },
  { src: BRAND_ASSETS.appStore.launch, label: "Launch" },
  { src: BRAND_ASSETS.appStore.kol, label: "KOL" },
  { src: BRAND_ASSETS.appStore.splash, label: "Splash" },
];

const flows = [
  { src: BRAND_ASSETS.flow.buySell, label: "Buy & Sell" },
  { src: BRAND_ASSETS.flow.memecoin, label: "Memecoins" },
  { src: BRAND_ASSETS.flow.portfolio, label: "Portfolio" },
  { src: BRAND_ASSETS.flow.launch, label: "Launch" },
];

export function AppShowcase() {
  const [activeTab, setActiveTab] = useState<"screens" | "flows">("screens");
  const items = activeTab === "screens" ? screenshots : flows;

  return (
    <section id="showcase" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Built for mobile degens
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-zinc-400">
            ChadWallet on iOS and Android — discover, trade, and track your bags
            with the same energy as the web dashboard.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("screens")}
            className={cn(
              "rounded-full px-5 py-2 text-sm font-medium transition",
              activeTab === "screens"
                ? "bg-[#39ff14] text-black"
                : "border border-white/10 text-zinc-400 hover:text-white",
            )}
          >
            App Screens
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("flows")}
            className={cn(
              "rounded-full px-5 py-2 text-sm font-medium transition",
              activeTab === "flows"
                ? "bg-[#39ff14] text-black"
                : "border border-white/10 text-zinc-400 hover:text-white",
            )}
          >
            Product Flows
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {items.map((shot) => (
            <div
              key={shot.label}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/40 transition hover:border-[#39ff14]/30 sm:rounded-3xl"
            >
              <div className="relative mx-auto aspect-[9/19] max-h-[280px] w-full overflow-hidden sm:max-h-[360px]">
                <SafeImage
                  src={shot.src}
                  alt={`ChadWallet ${shot.label}`}
                  fill
                  sizes="(max-width: 640px) 45vw, 220px"
                  className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                  fallbackLabel={shot.label}
                  fallbackClassName="absolute inset-0 h-full w-full rounded-none"
                />
              </div>
              <p className="border-t border-white/5 px-3 py-2.5 text-center text-xs text-zinc-400 sm:px-4 sm:py-3 sm:text-sm">
                {shot.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
