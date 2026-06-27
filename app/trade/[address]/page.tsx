import Link from "next/link";
import type { Metadata } from "next";
import { fetchTokenDetail, fetchTrendingTokens } from "@/lib/birdeye";
import { SITE_NAME } from "@/lib/site";
import { TradingRightPanel } from "@/components/trading/TradingRightPanel";
import { RecentTokenRecorder } from "@/components/trading/RecentTokenRecorder";
import { MarketActivityTabs } from "@/components/trading/MarketActivityTabs";
import { TokenChart } from "@/components/trading/TokenChart";
import { TokenHeader } from "@/components/trading/TokenHeader";
import { TradingLayout } from "@/components/trading/TradingLayout";
import { TradingPageHeader } from "@/components/trading/TradingPageHeader";
import { TrendingTokens } from "@/components/trading/TrendingTokens";
import { TokenSocialStrip } from "@/components/trading/TokenSocialStrip";
import { WatchlistToggle } from "@/components/trading/WatchlistToggle";
import { MobileBuyBar } from "@/components/trading/MobileBuyBar";

type TradePageProps = {
  params: Promise<{ address: string }>;
};

export async function generateMetadata({
  params,
}: TradePageProps): Promise<Metadata> {
  const { address } = await params;
  const decoded = decodeURIComponent(address);
  const { token } = await fetchTokenDetail(decoded);

  if (!token) {
    return {
      title: "Token not found",
    };
  }

  return {
    title: `${token.symbol} — ${token.name}`,
    description: `Trade ${token.symbol} on ${SITE_NAME}. Live chart, holders, and Jupiter quotes.`,
    openGraph: {
      title: `${token.symbol} on ${SITE_NAME}`,
      description: `Trade ${token.name} (${token.symbol}) with live Solana market data.`,
      images: token.logoURI ? [{ url: token.logoURI }] : undefined,
    },
  };
}

export default async function TradePage({ params }: TradePageProps) {
  const { address } = await params;
  const decoded = decodeURIComponent(address);
  const [{ token }, { tokens: trendingTokens }] = await Promise.all([
    fetchTokenDetail(decoded),
    fetchTrendingTokens(),
  ]);

  if (!token) {
    return (
      <>
        <TradingPageHeader />
        <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center gap-4 px-4 text-center">
          <h1 className="text-2xl font-bold text-white">Token not found</h1>
          <p className="text-sm text-zinc-400">
            We couldn&apos;t load data for{" "}
            <code className="rounded bg-zinc-900 px-1 py-0.5 text-xs">
              {decoded}
            </code>
            . Check the address or pick a trending token.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#39ff14]/50"
          >
            Back to trending
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <TradingPageHeader />
      <RecentTokenRecorder
        tokenAddress={token.address}
        tokenSymbol={token.symbol}
        tokenName={token.name}
        tokenLogoUri={token.logoURI}
      />
      <TradingLayout
        sidebar={
          <div className="fomo-card p-3">
            <TrendingTokens tokens={trendingTokens} selectedAddress={decoded} />
          </div>
        }
        header={
          <div className="fomo-card p-3 sm:p-4">
            <div className="flex items-start justify-between gap-4">
              <TokenHeader token={token} />
              <WatchlistToggle
                tokenAddress={token.address}
                tokenSymbol={token.symbol}
                tokenName={token.name}
                tokenLogoUri={token.logoURI}
              />
            </div>
            <div className="mt-3">
              <TokenSocialStrip />
            </div>
          </div>
        }
        chart={
          <div className="fomo-card p-3 sm:p-4">
            <TokenChart tokenAddress={token.address} />
          </div>
        }
        trades={<MarketActivityTabs tokenAddress={token.address} />}
        holders={null}
        panel={
          <div className="fomo-card p-3 sm:p-4">
            <TradingRightPanel
              tokenAddress={token.address}
              tokenSymbol={token.symbol}
              tokenPrice={token.price}
            />
          </div>
        }
      />
      <MobileBuyBar symbol={token.symbol} />
    </>
  );
}
