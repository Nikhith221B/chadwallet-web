"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Candle } from "@/types/token";
import {
  DataSourceBadge,
  DataState,
  SectionCard,
} from "@/components/trading/DataState";
import { Button } from "@/components/ui/Button";
import {
  formatChartTime,
  formatCompactUsd,
  formatUsd,
} from "@/lib/format";
import { fetchTokenCandles } from "@/lib/tokens-client";
import { cn } from "@/lib/utils";

const INTERVALS = ["1h", "4h", "1d"] as const;

type ChartInterval = (typeof INTERVALS)[number];

type TokenChartProps = {
  tokenAddress: string;
};

type ChartPoint = Candle & {
  label: string;
};

function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: ChartPoint }>;
}) {
  if (!active || !payload?.[0]) return null;

  const point = payload[0].payload;

  return (
    <div className="rounded-lg border border-white/10 bg-zinc-900/95 px-3 py-2 text-xs shadow-xl">
      <p className="mb-1 text-zinc-400">{point.label}</p>
      <p className="font-medium text-white">{formatUsd(point.close)}</p>
    </div>
  );
}

export function TokenChart({ tokenAddress }: TokenChartProps) {
  const [chartInterval, setChartInterval] = useState<ChartInterval>("1h");
  const [candles, setCandles] = useState<Candle[]>([]);
  const [source, setSource] = useState<"birdeye" | "mock">("mock");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchTokenCandles(tokenAddress, chartInterval);
        if (!cancelled) {
          setCandles(result.candles);
          setSource(result.source);
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Failed to load chart.",
          );
          setCandles([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => {
      cancelled = true;
    };
  }, [chartInterval, tokenAddress]);

  const chartData = useMemo<ChartPoint[]>(
    () =>
      candles.map((candle) => ({
        ...candle,
        label: formatChartTime(candle.unixTime),
      })),
    [candles],
  );

  const latestPrice = chartData.at(-1)?.close;

  return (
    <SectionCard
      title="Price chart"
      badge={<DataSourceBadge source={source} />}
      action={
        <div className="flex gap-1">
          {INTERVALS.map((value) => (
            <Button
              key={value}
              variant="ghost"
              type="button"
              className={cn(
                "rounded-full px-3 py-1 text-xs uppercase",
                chartInterval === value
                  ? "bg-[#39ff14] text-black"
                  : "border border-white/10 text-zinc-400",
              )}
              onClick={() => setChartInterval(value)}
            >
              {value}
            </Button>
          ))}
        </div>
      }
    >
      <DataState
        loading={loading}
        error={error}
        empty={!loading && !error && chartData.length === 0}
        emptyMessage="No chart data for this token."
        loadingMessage="Loading chart…"
        className="h-80 lg:h-96"
      >
        <div className="rounded-xl border border-white/10 bg-black/20 p-3">
          <div className="mb-3 flex items-center justify-between text-sm text-zinc-400">
            <p>Price action</p>
            {latestPrice != null ? (
              <p className="font-medium text-white">{formatCompactUsd(latestPrice)}</p>
            ) : null}
          </div>
          <div className="h-72 w-full lg:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#39ff14" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#39ff14" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: "#71717a", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  minTickGap={28}
                />
                <YAxis
                  tick={{ fill: "#71717a", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={56}
                  tickFormatter={(value: number) => formatCompactUsd(value)}
                />
                <Tooltip content={<ChartTooltip />} />
                <Area
                  type="monotone"
                  dataKey="close"
                  stroke="#39ff14"
                  strokeWidth={2}
                  fill="url(#priceFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </DataState>
    </SectionCard>
  );
}
