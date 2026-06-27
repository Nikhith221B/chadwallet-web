import type { TokenDetail } from "@/types/token";
import { SafeImage } from "@/components/ui/SafeImage";
import {
  formatCompactNumber,
  formatCompactUsd,
  formatPercent,
} from "@/lib/format";
import { cn } from "@/lib/utils";

type TokenHeaderProps = {
  token: TokenDetail;
};

function StatItem({
  label,
  value,
  valueClassName,
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="rounded-xl border border-white/5 bg-black/20 px-3 py-2">
      <p className="text-[11px] uppercase tracking-wide text-zinc-500">
        {label}
      </p>
      <p className={cn("mt-1 text-sm font-medium text-white", valueClassName)}>
        {value}
      </p>
    </div>
  );
}

export function TokenHeader({ token }: TokenHeaderProps) {
  const isUp = (token.priceChange24h ?? 0) >= 0;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative h-11 w-11 shrink-0">
            <SafeImage
              src={token.logoURI ?? ""}
              alt={token.symbol}
              width={44}
              height={44}
              className="rounded-xl"
              unoptimized
              fallbackLabel={token.symbol}
              fallbackClassName="h-11 w-11 rounded-xl"
            />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-xl font-bold text-white">{token.symbol}</h1>
            <p className="truncate text-xs text-zinc-400">{token.name}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xl font-semibold text-white">
            {formatCompactUsd(token.price)}
          </p>
          <p
            className={cn(
              "inline-flex rounded-full px-2 py-0.5 text-xs font-semibold",
              isUp ? "bg-[#39ff14]/10 text-[#39ff14]" : "bg-red-500/10 text-red-400",
            )}
          >
            {formatPercent(token.priceChange24h)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <StatItem label="Market cap" value={formatCompactUsd(token.marketCap)} />
        <StatItem label="Volume 24h" value={formatCompactUsd(token.volume24h)} />
        <StatItem label="Liquidity" value={formatCompactUsd(token.liquidity)} />
        <StatItem label="Holders" value={formatCompactNumber(token.holderCount)} />
      </div>
      <p className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-zinc-400">
        Community pulse: <span className="text-white">12 traders watching</span>
      </p>
    </div>
  );
}
