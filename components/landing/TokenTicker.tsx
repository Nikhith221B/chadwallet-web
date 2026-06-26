"use client";

import Link from "next/link";
import type { TrendingToken } from "@/types/token";
import { formatCompactUsd, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

type TokenTickerProps = {
  tokens: TrendingToken[];
  className?: string;
  reverse?: boolean;
};

function buildTradeHref(address: string) {
  return `/trade/${encodeURIComponent(address)}`;
}

export function TokenTicker({ tokens, className, reverse }: TokenTickerProps) {
  if (tokens.length === 0) return null;

  const items = [...tokens, ...tokens];

  return (
    <div
      className={cn(
        "group overflow-hidden border-y border-white/10 bg-black/60 py-3",
        className,
      )}
    >
      <div
        className={cn(
          "flex w-max gap-10 px-4",
          reverse ? "animate-ticker-reverse" : "animate-ticker",
          "group-hover:[animation-play-state:paused]",
        )}
      >
        {items.map((token, index) => (
          <Link
            key={`${token.address}-${index}`}
            href={buildTradeHref(token.address)}
            className="flex shrink-0 items-center gap-3 text-sm text-zinc-300 transition hover:text-white"
          >
            <span className="font-semibold text-white">{token.symbol}</span>
            <span className="text-zinc-500">·</span>
            <span>{formatCompactUsd(token.price)}</span>
            <span
              className={cn(
                "font-medium",
                (token.priceChange24h ?? 0) >= 0
                  ? "text-[#39ff14]"
                  : "text-red-400",
              )}
            >
              {formatPercent(token.priceChange24h)}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
