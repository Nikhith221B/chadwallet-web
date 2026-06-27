import { fetchTrendingFromApi } from "@/lib/tokens-server";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { TokenTicker } from "@/components/landing/TokenTicker";
import { Hero } from "@/components/landing/Hero";
import { TrendingGrid } from "@/components/landing/TrendingGrid";
import { DownloadButtons } from "@/components/landing/DownloadButtons";
import { Footer } from "@/components/landing/Footer";
import { FomoFeatureSections } from "@/components/landing/FomoFeatureSections";
import { TradeAnywhereSection } from "@/components/landing/TradeAnywhereSection";

export const revalidate = 60;

export default async function Home() {
  const { tokens, source } = await fetchTrendingFromApi();
  const isLive = source === "birdeye";

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <LandingHeader />
      <TokenTicker tokens={tokens} />
      <main>
        <Hero />
        <TrendingGrid tokens={tokens} isLive={isLive} />
        <FomoFeatureSections />
        <TradeAnywhereSection />
        <section id="download" className="px-6 pb-20 pt-6">
          <div className="mx-auto max-w-7xl text-center">
            <p className="fomo-label mb-3 text-[#39ff14]">a trading app for the rest of us</p>
            <h2 className="mb-3 text-3xl font-bold text-white sm:text-4xl">
              Join the next wave of ChadWallet traders
            </h2>
            <p className="mb-8 text-zinc-400">
              Start trading on web and keep your mobile flow in sync.
            </p>
            <a
              href="#trending"
              className="mb-5 inline-flex rounded-full border border-[#39ff14]/50 px-6 py-2 text-sm font-semibold text-[#39ff14] transition hover:bg-[#39ff14]/10"
            >
              Start trading
            </a>
            <DownloadButtons />
          </div>
        </section>
      </main>
      <TokenTicker tokens={tokens} reverse />
      <Footer />
    </div>
  );
}
