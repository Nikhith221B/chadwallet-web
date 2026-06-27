import { BRAND_ASSETS } from "@/lib/constants";
import { SafeImage } from "@/components/ui/SafeImage";

export function TradeAnywhereSection() {
  return (
    <section className="px-4 pb-16 sm:px-6 sm:pb-20">
      <div className="fomo-card mx-auto grid max-w-7xl gap-8 p-6 lg:grid-cols-2 lg:items-center lg:p-8">
        <div>
          <p className="fomo-label mb-2 text-[#39ff14]">NOW AVAILABLE ON WEB</p>
          <h2 className="fomo-display text-3xl font-bold text-white sm:text-4xl">
            trade from anywhere. never lose a beat.
          </h2>
          <p className="mt-4 max-w-xl text-zinc-400">
            Open a trade on your phone, monitor it on desktop, and keep your
            ChadWallet identity and watchlist synced end to end.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-2">
            <SafeImage
              src={BRAND_ASSETS.appStore.search}
              alt="ChadWallet mobile trading"
              width={280}
              height={560}
              className="h-auto w-full rounded-xl object-cover"
              unoptimized
              fallbackLabel="App"
              fallbackClassName="h-[260px] w-full rounded-xl"
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-2">
            <SafeImage
              src={BRAND_ASSETS.flow.portfolio}
              alt="ChadWallet web and portfolio flow"
              width={280}
              height={560}
              className="h-auto w-full rounded-xl object-cover"
              unoptimized
              fallbackLabel="Flow"
              fallbackClassName="h-[260px] w-full rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
