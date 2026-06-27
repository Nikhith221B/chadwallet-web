import { TradingPageHeader } from "@/components/trading/TradingPageHeader";

function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-2xl border border-white/10 bg-zinc-900/50 ${className ?? ""}`}
    />
  );
}

export default function TradeLoading() {
  return (
    <>
      <TradingPageHeader />
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-4 p-4 lg:grid-cols-[minmax(230px,270px)_minmax(0,1fr)_minmax(300px,340px)]">
        <SkeletonBlock className="order-1 h-56 lg:col-start-2" />
        <SkeletonBlock className="order-2 h-[360px] lg:col-start-2" />
        <SkeletonBlock className="order-3 h-[440px] lg:col-start-3 lg:row-span-4 lg:row-start-1" />
        <SkeletonBlock className="order-4 h-72 lg:col-start-2" />
        <SkeletonBlock className="order-5 h-80 lg:col-start-1 lg:row-span-4 lg:row-start-1" />
      </div>
    </>
  );
}
