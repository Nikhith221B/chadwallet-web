import type {
  Candle,
  Holder,
  LiveTrade,
  TokenDetail,
  TrendingToken,
} from "@/types/token";
import { MOCK_TOKENS } from "@/lib/constants";

const BIRDEYE_BASE_URL = "https://public-api.birdeye.so";
const REVALIDATE_SECONDS = 60;

export type DataSource = "birdeye" | "mock";

export type TrendingResult = {
  tokens: TrendingToken[];
  source: DataSource;
};

type BirdEyeEnvelope<T> = {
  success?: boolean;
  data?: T;
};

type BirdEyeTrendingItem = {
  address?: string;
  symbol?: string;
  name?: string;
  logoURI?: string;
  icon?: string;
  price?: number;
  priceChange24hPercent?: number;
  v24hChangePercent?: number;
  volume24hUSD?: number;
  v24hUSD?: number;
  liquidity?: number;
};

type BirdEyeTokenOverview = {
  address?: string;
  symbol?: string;
  name?: string;
  logoURI?: string;
  icon?: string;
  price?: number;
  priceChange24hPercent?: number;
  mc?: number;
  marketCap?: number;
  liquidity?: number;
  v24hUSD?: number;
  holder?: number;
};

type BirdEyeHolderItem = {
  owner?: string;
  address?: string;
  amount?: number;
  ui_amount?: number;
  uiAmount?: number;
  valueUsd?: number;
  value_usd?: number;
  percentage?: number;
  percent?: number;
};

type BirdEyeTradeItem = {
  txHash?: string;
  signature?: string;
  owner?: string;
  blockUnixTime?: number;
  side?: string;
  price?: number;
  volumeUSD?: number;
  volumeUsd?: number;
  from?: { address?: string; uiAmount?: number; symbol?: string };
  to?: { address?: string; uiAmount?: number; symbol?: string };
};

type BirdEyeOhlcvItem = {
  unixTime?: number;
  o?: number;
  h?: number;
  l?: number;
  c?: number;
  v?: number;
  open?: number;
  high?: number;
  low?: number;
  close?: number;
  volume?: number;
};

const OHLCV_TYPE_MAP: Record<string, string> = {
  "1m": "1m",
  "5m": "5m",
  "15m": "15m",
  "1h": "1H",
  "4h": "4H",
  "1d": "1D",
};

function getApiKey(): string | undefined {
  return process.env.BIRDEYE_API_KEY;
}

function isValidSolanaAddress(address: string): boolean {
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address);
}

async function birdeyeRequest<T>(
  path: string,
  params?: Record<string, string>,
): Promise<T | null> {
  const apiKey = getApiKey();
  if (!apiKey) return null;

  const url = new URL(path, BIRDEYE_BASE_URL);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      url.searchParams.set(key, value);
    }
  }

  try {
    const response = await fetch(url.toString(), {
      headers: {
        "X-API-KEY": apiKey,
        "x-chain": "solana",
        accept: "application/json",
      },
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!response.ok) return null;

    const json = (await response.json()) as BirdEyeEnvelope<T>;
    if (json.success === false || json.data == null) return null;

    return json.data;
  } catch {
    return null;
  }
}

function normalizeTrendingToken(item: BirdEyeTrendingItem): TrendingToken | null {
  if (!item.address || !item.symbol) return null;

  return {
    address: item.address,
    symbol: item.symbol,
    name: item.name ?? item.symbol,
    logoURI: item.logoURI ?? item.icon,
    price: item.price,
    priceChange24h: item.priceChange24hPercent ?? item.v24hChangePercent,
    volume24h: item.volume24hUSD ?? item.v24hUSD,
    liquidity: item.liquidity,
  };
}

function normalizeTokenDetail(
  address: string,
  item: BirdEyeTokenOverview,
): TokenDetail {
  return {
    address: item.address ?? address,
    symbol: item.symbol ?? "TOKEN",
    name: item.name ?? item.symbol ?? "Unknown Token",
    logoURI: item.logoURI ?? item.icon,
    price: item.price,
    priceChange24h: item.priceChange24hPercent,
    marketCap: item.mc ?? item.marketCap,
    liquidity: item.liquidity,
    volume24h: item.v24hUSD,
    holderCount: item.holder,
  };
}

function normalizeHolder(item: BirdEyeHolderItem): Holder | null {
  const owner = item.owner ?? item.address;
  if (!owner) return null;

  return {
    owner,
    amount: item.ui_amount ?? item.uiAmount ?? item.amount ?? 0,
    valueUsd: item.valueUsd ?? item.value_usd,
    percentage: item.percentage ?? item.percent,
  };
}

function dedupeTrades(trades: LiveTrade[]): LiveTrade[] {
  const seen = new Set<string>();
  return trades.filter((trade) => {
    const key = `${trade.signature}:${trade.timestamp}:${trade.wallet}:${trade.side}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function normalizeTrade(
  item: BirdEyeTradeItem,
  tokenAddress: string,
): LiveTrade | null {
  const signature = item.txHash ?? item.signature;
  if (!signature) return null;

  const timestamp = item.blockUnixTime ?? 0;
  const toAddress = item.to?.address;
  const side: "buy" | "sell" =
    toAddress?.toLowerCase() === tokenAddress.toLowerCase() ? "buy" : "sell";

  return {
    signature,
    side: item.side === "buy" || item.side === "sell" ? item.side : side,
    price: item.price ?? 0,
    amount:
      side === "buy"
        ? (item.to?.uiAmount ?? 0)
        : (item.from?.uiAmount ?? 0),
    valueUsd: item.volumeUSD ?? item.volumeUsd ?? 0,
    wallet: item.owner ?? "",
    timestamp,
  };
}

function normalizeCandle(item: BirdEyeOhlcvItem): Candle | null {
  const unixTime = item.unixTime;
  const open = item.o ?? item.open;
  const high = item.h ?? item.high;
  const low = item.l ?? item.low;
  const close = item.c ?? item.close;

  if (
    unixTime == null ||
    open == null ||
    high == null ||
    low == null ||
    close == null
  ) {
    return null;
  }

  return {
    unixTime,
    open,
    high,
    low,
    close,
    volume: item.v ?? item.volume,
  };
}

function mockTokenDetail(address: string): TokenDetail | null {
  const mock = MOCK_TOKENS.find((token) => token.address === address);
  if (mock) return mock;

  if (!isValidSolanaAddress(address)) return null;

  return {
    address,
    symbol: "TOKEN",
    name: "Unknown Token",
  };
}

function mockHolders(address: string): Holder[] {
  return Array.from({ length: 5 }, (_, index) => ({
    owner: `${address.slice(0, 4)}${"x".repeat(28)}${String(index).padStart(2, "0")}`,
    amount: 1_000_000 / (index + 1),
    valueUsd: 50_000 / (index + 1),
    percentage: 20 - index * 3,
  }));
}

function mockTrades(address: string): LiveTrade[] {
  const now = Math.floor(Date.now() / 1000);
  return Array.from({ length: 8 }, (_, index) => ({
    signature: `${address.slice(0, 8)}${"a".repeat(40)}${index}`,
    side: index % 2 === 0 ? "buy" : "sell",
    price: 0.5 + index * 0.03,
    amount: 10_000 + index * 1_500,
    valueUsd: 1_200 + index * 180,
    wallet: `${address.slice(0, 6)}${"b".repeat(30)}${index}`,
    timestamp: now - index * 120,
  }));
}

function mockOhlcv(address: string, type: string): Candle[] {
  const now = Math.floor(Date.now() / 1000);
  const intervalSeconds: Record<string, number> = {
    "1m": 60,
    "5m": 300,
    "15m": 900,
    "1h": 3600,
    "4h": 14400,
    "1d": 86400,
  };
  const step = intervalSeconds[type] ?? 3600;
  const seed = address.charCodeAt(0) % 10;
  let price = 0.5 + seed * 0.1;

  return Array.from({ length: 48 }, (_, index) => {
    const delta = Math.sin(index / 4) * 0.05;
    const open = price;
    const close = Math.max(0.0001, open + delta);
    const high = Math.max(open, close) + 0.02;
    const low = Math.min(open, close) - 0.02;
    price = close;

    return {
      unixTime: now - (47 - index) * step,
      open,
      high,
      low,
      close,
      volume: 10_000 + index * 500,
    };
  });
}

export async function fetchTrendingTokens(): Promise<TrendingResult> {
  const data = await birdeyeRequest<{ tokens?: BirdEyeTrendingItem[] }>(
    "/defi/token_trending",
    {
      sort_by: "rank",
      sort_type: "asc",
      offset: "0",
      limit: "20",
    },
  );

  const tokens =
    data?.tokens
      ?.map(normalizeTrendingToken)
      .filter((token): token is TrendingToken => token != null) ?? [];

  if (tokens.length > 0) {
    return { tokens, source: "birdeye" };
  }

  return { tokens: MOCK_TOKENS, source: "mock" };
}

export async function fetchTokenDetail(
  address: string,
): Promise<{ token: TokenDetail | null; source: DataSource }> {
  if (!isValidSolanaAddress(address)) {
    return { token: null, source: "mock" };
  }

  const data = await birdeyeRequest<BirdEyeTokenOverview>(
    "/defi/token_overview",
    { address },
  );

  if (data) {
    return {
      token: normalizeTokenDetail(address, data),
      source: "birdeye",
    };
  }

  return {
    token: mockTokenDetail(address),
    source: "mock",
  };
}

export async function fetchTokenOhlcv(
  address: string,
  type = "1h",
): Promise<{ candles: Candle[]; source: DataSource }> {
  if (!isValidSolanaAddress(address)) {
    return { candles: [], source: "mock" };
  }

  const birdeyeType = OHLCV_TYPE_MAP[type] ?? "1H";
  const timeTo = Math.floor(Date.now() / 1000);
  const timeFrom = timeTo - 60 * 60 * 48;

  const data = await birdeyeRequest<{ items?: BirdEyeOhlcvItem[] }>(
    "/defi/ohlcv",
    {
      address,
      type: birdeyeType,
      time_from: String(timeFrom),
      time_to: String(timeTo),
    },
  );

  const candles =
    data?.items
      ?.map(normalizeCandle)
      .filter((candle): candle is Candle => candle != null) ?? [];

  if (candles.length > 0) {
    return { candles, source: "birdeye" };
  }

  return { candles: mockOhlcv(address, type), source: "mock" };
}

export async function fetchTokenHolders(
  address: string,
): Promise<{ holders: Holder[]; source: DataSource }> {
  if (!isValidSolanaAddress(address)) {
    return { holders: [], source: "mock" };
  }

  const data = await birdeyeRequest<{ items?: BirdEyeHolderItem[] }>(
    "/defi/v3/token/holder",
    {
      address,
      offset: "0",
      limit: "20",
    },
  );

  const holders =
    data?.items
      ?.map(normalizeHolder)
      .filter((holder): holder is Holder => holder != null) ?? [];

  if (holders.length > 0) {
    return { holders, source: "birdeye" };
  }

  return { holders: mockHolders(address), source: "mock" };
}

export async function fetchTokenTrades(
  address: string,
): Promise<{ trades: LiveTrade[]; source: DataSource }> {
  if (!isValidSolanaAddress(address)) {
    return { trades: [], source: "mock" };
  }

  const data = await birdeyeRequest<{ items?: BirdEyeTradeItem[] }>(
    "/defi/v3/token/txs",
    {
      address,
      offset: "0",
      limit: "20",
      tx_type: "swap",
      sort_type: "desc",
    },
  );

  const trades =
    data?.items
      ?.map((item) => normalizeTrade(item, address))
      .filter((trade): trade is LiveTrade => trade != null) ?? [];

  if (trades.length > 0) {
    return { trades: dedupeTrades(trades), source: "birdeye" };
  }

  const legacyData = await birdeyeRequest<{ items?: BirdEyeTradeItem[] }>(
    "/defi/txs/token",
    {
      address,
      offset: "0",
      limit: "20",
      tx_type: "swap",
      sort_type: "desc",
    },
  );

  const legacyTrades =
    legacyData?.items
      ?.map((item) => normalizeTrade(item, address))
      .filter((trade): trade is LiveTrade => trade != null) ?? [];

  if (legacyTrades.length > 0) {
    return { trades: dedupeTrades(legacyTrades), source: "birdeye" };
  }

  return { trades: mockTrades(address), source: "mock" };
}

export { isValidSolanaAddress };
