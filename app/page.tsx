import { fetchTrendingFromApi } from "@/lib/tokens-server";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { TokenTicker } from "@/components/landing/TokenTicker";
import { Hero } from "@/components/landing/Hero";
import { TrendingGrid } from "@/components/landing/TrendingGrid";
import { AppShowcase } from "@/components/landing/AppShowcase";
import { DownloadButtons } from "@/components/landing/DownloadButtons";
import { Footer } from "@/components/landing/Footer";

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
        <AppShowcase />
        <section className="px-6 pb-20 pt-4">
          <div className="mx-auto max-w-7xl text-center">
            <h2 className="mb-3 text-2xl font-bold text-white">
              Take ChadWallet everywhere
            </h2>
            <p className="mb-8 text-zinc-400">
              Same speed. Same vibes. In your pocket.
            </p>
            <DownloadButtons />
          </div>
        </section>
      </main>
      <TokenTicker tokens={tokens} reverse />
      <Footer />
    </div>
  );
}
