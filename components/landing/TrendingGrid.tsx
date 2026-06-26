import { Flame, Radio } from "lucide-react";
import type { TrendingToken } from "@/types/token";
import { TokenCard } from "@/components/landing/TokenCard";

type TrendingGridProps = {
  tokens: TrendingToken[];
  isLive?: boolean;
};

export function TrendingGrid({ tokens, isLive = false }: TrendingGridProps) {
  return (
    <section id="trending" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 text-sm text-[#39ff14]">
                <Flame className="h-4 w-4" />
                Live market heat
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                  isLive
                    ? "bg-[#39ff14]/10 text-[#39ff14]"
                    : "bg-zinc-800 text-zinc-400"
                }`}
              >
                <Radio className="h-3 w-3" />
                {isLive ? "BirdEye live" : "Mock fallback"}
              </span>
            </div>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Trending on Solana
            </h2>
            <p className="mt-2 max-w-xl text-zinc-400">
              {isLive
                ? "Real-time trending tokens powered by BirdEye. Tap any card to trade."
                : "Showing mock tokens — add BIRDEYE_API_KEY to .env.local for live data."}
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {tokens.map((token) => (
            <TokenCard key={token.address} token={token} />
          ))}
        </div>
      </div>
    </section>
  );
}
