import Link from "next/link";
import type { TrendingToken } from "@/types/token";
import { SafeImage } from "@/components/ui/SafeImage";
import {
  formatCompactUsd,
  formatPercent,
} from "@/lib/format";
import { cn } from "@/lib/utils";

type TrendingTokensProps = {
  tokens: TrendingToken[];
  selectedAddress?: string;
};

function buildTradeHref(address: string) {
  return `/trade/${encodeURIComponent(address)}`;
}

export function TrendingTokens({ tokens, selectedAddress }: TrendingTokensProps) {
  if (tokens.length === 0) {
    return (
      <div className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">
          Trending
        </h2>
        <p className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-500">
          No trending tokens right now.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">
        Trending
      </h2>
      <ul className="space-y-1">
        {tokens.map((token) => {
          const isSelected = selectedAddress === token.address;
          const isUp = (token.priceChange24h ?? 0) >= 0;

          return (
            <li key={token.address}>
              <Link
                href={buildTradeHref(token.address)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 transition",
                  isSelected
                    ? "bg-[#39ff14]/10 ring-1 ring-[#39ff14]/30"
                    : "hover:bg-white/5",
                )}
              >
                <div className="relative h-9 w-9 shrink-0">
                  <SafeImage
                    src={token.logoURI ?? ""}
                    alt={token.symbol}
                    width={36}
                    height={36}
                    className="rounded-full"
                    unoptimized
                    fallbackLabel={token.symbol}
                    fallbackClassName="h-9 w-9 rounded-full"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-medium text-white">
                      {token.symbol}
                    </span>
                    <span className="shrink-0 text-sm text-zinc-300">
                      {formatCompactUsd(token.price)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="truncate text-zinc-500">{token.name}</span>
                    <span
                      className={cn(
                        "shrink-0",
                        isUp ? "text-[#39ff14]" : "text-red-400",
                      )}
                    >
                      {formatPercent(token.priceChange24h)}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
