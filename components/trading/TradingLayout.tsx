import type { ReactNode } from "react";

type TradingLayoutProps = {
  sidebar: ReactNode;
  header: ReactNode;
  chart: ReactNode;
  trades: ReactNode;
  holders: ReactNode;
  panel: ReactNode;
};

export function TradingLayout({
  sidebar,
  header,
  chart,
  trades,
  holders,
  panel,
}: TradingLayoutProps) {
  return (
    <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-4 p-4 lg:grid-cols-[minmax(240px,280px)_minmax(0,1fr)_minmax(280px,320px)] lg:grid-rows-[auto_auto_auto_auto] lg:items-start">
      {/* Mobile: header → panel → chart → trades → holders → trending */}
      <div className="order-1 lg:col-start-2 lg:row-start-1">{header}</div>

      <aside className="order-2 lg:sticky lg:top-20 lg:col-start-3 lg:row-span-4 lg:row-start-1 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
        <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-4">
          {panel}
        </div>
      </aside>

      <div className="order-3 lg:col-start-2 lg:row-start-2">{chart}</div>
      <div className="order-4 lg:col-start-2 lg:row-start-3">{trades}</div>
      <div className="order-5 lg:col-start-2 lg:row-start-4">{holders}</div>

      <aside className="order-6 lg:sticky lg:top-20 lg:col-start-1 lg:row-span-4 lg:row-start-1 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
        <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-4">
          {sidebar}
        </div>
      </aside>
    </div>
  );
}
