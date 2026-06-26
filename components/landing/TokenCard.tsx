import Link from "next/link";
import { TrendingUp } from "lucide-react";
import type { TrendingToken } from "@/types/token";
import { formatCompactNumber, formatCompactUsd, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";
import { SafeImage } from "@/components/ui/SafeImage";

type TokenCardProps = {
  token: TrendingToken;
};

function buildTradeHref(address: string) {
  return `/trade/${encodeURIComponent(address)}`;
}

export function TokenCard({ token }: TokenCardProps) {
  const isUp = (token.priceChange24h ?? 0) >= 0;

  return (
    <Link
      href={buildTradeHref(token.address)}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#39ff14]/40 hover:bg-zinc-900 hover:shadow-lg hover:shadow-[#39ff14]/5"
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#39ff14]/5 blur-2xl transition group-hover:bg-[#39ff14]/10" />

      <div className="relative flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <SafeImage
            src={token.logoURI ?? ""}
            alt={token.symbol}
            width={44}
            height={44}
            className="rounded-full"
            unoptimized
            fallbackLabel={token.symbol}
            fallbackClassName="h-11 w-11 rounded-full"
          />
          <div className="min-w-0">
            <p className="truncate font-semibold text-white">{token.symbol}</p>
            <p className="truncate text-sm text-zinc-500">{token.name}</p>
          </div>
        </div>
        <div
          className={cn(
            "flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium",
            isUp
              ? "bg-[#39ff14]/10 text-[#39ff14]"
              : "bg-red-500/10 text-red-400",
          )}
        >
          <TrendingUp
            className={cn("h-3 w-3", !isUp && "rotate-180")}
          />
          {formatPercent(token.priceChange24h)}
        </div>
      </div>

      <div className="relative mt-5 grid grid-cols-2 gap-3 border-t border-white/5 pt-4">
        <div>
          <p className="text-xs text-zinc-500">Price</p>
          <p className="mt-0.5 font-medium text-white">
            {formatCompactUsd(token.price)}
          </p>
        </div>
        <div>
          <p className="text-xs text-zinc-500">24h Volume</p>
          <p className="mt-0.5 font-medium text-white">
            {formatCompactUsd(token.volume24h)}
          </p>
        </div>
        <div className="col-span-2">
          <p className="text-xs text-zinc-500">Liquidity</p>
          <p className="mt-0.5 font-medium text-zinc-300">
            {formatCompactNumber(token.liquidity)}
          </p>
        </div>
      </div>
    </Link>
  );
}
