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
    <div className="space-y-4">
      <div className="flex items-start gap-4">
        <div className="relative h-14 w-14 shrink-0">
          <SafeImage
            src={token.logoURI ?? ""}
            alt={token.symbol}
            width={56}
            height={56}
            className="rounded-2xl"
            unoptimized
            fallbackLabel={token.symbol}
            fallbackClassName="h-14 w-14 rounded-2xl"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold text-white">{token.symbol}</h1>
              <p className="text-zinc-400">{token.name}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-semibold text-white">
                {formatCompactUsd(token.price)}
              </p>
              <p
                className={cn(
                  "text-sm font-medium",
                  isUp ? "text-[#39ff14]" : "text-red-400",
                )}
              >
                {formatPercent(token.priceChange24h)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <StatItem label="Market cap" value={formatCompactUsd(token.marketCap)} />
        <StatItem label="Volume 24h" value={formatCompactUsd(token.volume24h)} />
        <StatItem label="Liquidity" value={formatCompactUsd(token.liquidity)} />
        <StatItem
          label="Holders"
          value={formatCompactNumber(token.holderCount)}
        />
      </div>
    </div>
  );
}
