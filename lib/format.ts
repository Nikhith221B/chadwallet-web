const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatUsd(value?: number | null): string {
  if (value == null || Number.isNaN(value)) return "—";
  if (value > 0 && value < 0.01) return `$${value.toFixed(6)}`;
  return usdFormatter.format(value);
}

function compactSuffix(value: number): string {
  const abs = Math.abs(value);
  if (abs >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(2)}B`;
  if (abs >= 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`;
  if (abs >= 1_000) return `${(value / 1_000).toFixed(2)}K`;
  return value.toFixed(2);
}

export function formatCompactUsd(value?: number | null): string {
  if (value == null || Number.isNaN(value)) return "—";
  if (value > 0 && value < 0.01) return `$${value.toFixed(6)}`;
  const abs = Math.abs(value);
  if (abs >= 1_000) return `$${compactSuffix(value)}`;
  return usdFormatter.format(value);
}

export function formatCompactNumber(value?: number | null): string {
  if (value == null || Number.isNaN(value)) return "—";
  const abs = Math.abs(value);
  if (abs >= 1_000) return compactSuffix(value);
  return value.toFixed(2);
}

export function formatPercent(value?: number | null, digits = 2): string {
  if (value == null || Number.isNaN(value)) return "—";
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(digits)}%`;
}

export function truncateAddress(
  address?: string | null,
  start = 4,
  end = 4,
): string {
  if (!address) return "—";
  if (address.length <= start + end) return address;
  return `${address.slice(0, start)}…${address.slice(-end)}`;
}

export function formatTokenAmount(value?: number | null, maxDecimals = 6): string {
  if (value == null || Number.isNaN(value)) return "—";
  if (value === 0) return "0";
  if (value < 0.000001) return value.toExponential(2);
  return value.toLocaleString("en-US", {
    maximumFractionDigits: maxDecimals,
  });
}

export function formatRelativeTime(unixSeconds?: number | null): string {
  if (unixSeconds == null) return "—";

  const diff = Math.max(0, Math.floor(Date.now() / 1000) - unixSeconds);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export function formatChartTime(unixSeconds: number): string {
  return new Date(unixSeconds * 1000).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
