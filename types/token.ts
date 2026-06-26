export type TrendingToken = {
  address: string;
  symbol: string;
  name: string;
  logoURI?: string;
  price?: number;
  priceChange24h?: number;
  volume24h?: number;
  liquidity?: number;
};

export type TokenDetail = TrendingToken & {
  marketCap?: number;
  holderCount?: number;
};

export type Candle = {
  unixTime: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
};

export type Holder = {
  owner: string;
  amount: number;
  valueUsd?: number;
  percentage?: number;
};

export type LiveTrade = {
  signature: string;
  side: "buy" | "sell";
  price: number;
  amount: number;
  valueUsd: number;
  wallet: string;
  timestamp: number;
};
