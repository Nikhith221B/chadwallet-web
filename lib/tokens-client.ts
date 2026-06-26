import type { Candle, Holder, LiveTrade } from "@/types/token";

export type DataSource = "birdeye" | "mock";

async function fetchFromApi<T>(url: string): Promise<{ data: T; source: DataSource }> {
  const response = await fetch(url);

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    throw new Error(body?.error ?? "Failed to load data.");
  }

  const sourceHeader = response.headers.get("X-Data-Source");
  const data = (await response.json()) as T;

  return {
    data,
    source: sourceHeader === "birdeye" ? "birdeye" : "mock",
  };
}

export async function fetchTokenCandles(
  address: string,
  type = "1h",
): Promise<{ candles: Candle[]; source: DataSource }> {
  const encoded = encodeURIComponent(address);
  const { data, source } = await fetchFromApi<Candle[]>(
    `/api/tokens/${encoded}/ohlcv?type=${type}`,
  );
  return { candles: data, source };
}

export async function fetchTokenHoldersClient(
  address: string,
): Promise<{ holders: Holder[]; source: DataSource }> {
  const encoded = encodeURIComponent(address);
  const { data, source } = await fetchFromApi<Holder[]>(
    `/api/tokens/${encoded}/holders`,
  );
  return { holders: data, source };
}

export async function fetchTokenTradesClient(
  address: string,
): Promise<{ trades: LiveTrade[]; source: DataSource }> {
  const encoded = encodeURIComponent(address);
  const { data, source } = await fetchFromApi<LiveTrade[]>(
    `/api/tokens/${encoded}/trades`,
  );
  return { trades: data, source };
}
