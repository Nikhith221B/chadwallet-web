import type { TrendingToken } from "@/types/token";

export const SOL_MINT = "So11111111111111111111111111111111111111112";

export function getSolanaExplorerUrl(signature: string): string {
  return `https://solscan.io/tx/${signature}`;
}

export const APP_LINKS = {
  ios: "https://apps.apple.com/us/app/chadwallet/id6757367474",
  android:
    "https://play.google.com/store/apps/details?id=xyz.chadwallet.www",
  website: "https://www.chadwallet.xyz",
  twitter: "https://x.com/chadwallet",
  site: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const BRAND_ASSETS = {
  logoLight: "/brand/logo/light.png",
  logoDark: "/brand/logo/dark.png",
  video: "/brand/video/chadwallet.mp4",
  appStore: {
    discover: "/brand/app store/discover.png",
    portfolio: "/brand/app store/portfolio.png",
    deposit: "/brand/app store/deposit.png",
    launch: "/brand/app store/launch.png",
    search: "/brand/app store/search.png",
    token: "/brand/app store/token.png",
    splash: "/brand/app store/splash.png",
    kol: "/brand/app store/kol.png",
    x: "/brand/app store/x.png",
  },
  flow: {
    buySell: "/brand/flow/buy-sell-4.png",
    portfolio: "/brand/flow/portfolio-4.png",
    memecoin: "/brand/flow/memecoin-4.png",
    launch: "/brand/flow/launch-4.png",
    kol: "/brand/flow/kol-4.png",
    relaunch: "/brand/flow/relaunch-4.png",
  },
} as const;

/** Well-known Solana tokens for mock UI until BirdEye is wired up. */
export const MOCK_TOKENS: TrendingToken[] = [
  {
    address: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
    symbol: "BONK",
    name: "Bonk",
    logoURI:
      "https://arweave.net/hQiPZOsRZXGXBJd_82PhVdlM_hACsT_q6wqwf5cSY7I",
    price: 0.000024,
    priceChange24h: 12.4,
    volume24h: 48_200_000,
    liquidity: 12_500_000,
  },
  {
    address: "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm",
    symbol: "WIF",
    name: "dogwifhat",
    logoURI: "https://bafkreibk3covs5l4qci6i5svxegn3ps4cl6mhr7kz5wdnqiz2pmcdji3y",
    price: 2.14,
    priceChange24h: -3.2,
    volume24h: 92_100_000,
    liquidity: 28_400_000,
  },
  {
    address: "7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr",
    symbol: "POPCAT",
    name: "Popcat",
    logoURI:
      "https://bafkreib3puxxjysv2yad7p5mym5yb6gq3x6i5svxegn3ps4cl6mhr7kz5",
    price: 1.08,
    priceChange24h: 8.7,
    volume24h: 31_600_000,
    liquidity: 9_800_000,
  },
  {
    address: "HZ1JovNiVvGrGNiiYvEozEVgZ58xaU3RKwX8eACQBCt3",
    symbol: "PYTH",
    name: "Pyth Network",
    logoURI:
      "https://pyth.network/token/pyth.png",
    price: 0.42,
    priceChange24h: 1.5,
    volume24h: 18_300_000,
    liquidity: 15_200_000,
  },
  {
    address: "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN",
    symbol: "JUP",
    name: "Jupiter",
    logoURI: "https://static.jup.ag/jup/icon.png",
    price: 0.98,
    priceChange24h: 4.1,
    volume24h: 55_700_000,
    liquidity: 42_100_000,
  },
  {
    address: "9BB6NFEcjBCtnNLFko2FqVQBq8HHM13kCyYcdQbgpump",
    symbol: "FARTCOIN",
    name: "Fartcoin",
    price: 0.87,
    priceChange24h: 22.3,
    volume24h: 74_200_000,
    liquidity: 11_300_000,
  },
];

export const DEFAULT_SLIPPAGE_BPS = 100;
