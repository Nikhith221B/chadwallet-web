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
    <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-3 p-3 lg:grid-cols-[minmax(240px,280px)_minmax(0,1fr)_minmax(310px,340px)] lg:grid-rows-[auto_auto_auto_auto] lg:items-start">
      {/* Mobile: header → chart → panel → trades → holders → trending */}
      <div className="order-1 lg:col-start-2 lg:row-start-1">{header}</div>
      <div className="order-2 lg:col-start-2 lg:row-start-2">{chart}</div>
      <aside className="order-3 lg:sticky lg:top-20 lg:col-start-3 lg:row-span-4 lg:row-start-1 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
        {panel}
      </aside>
      {trades ? (
        <div className="order-4 lg:col-start-2 lg:row-start-3">{trades}</div>
      ) : null}
      {holders ? (
        <div className="order-5 lg:col-start-2 lg:row-start-4">{holders}</div>
      ) : null}
      <aside className="order-6 lg:sticky lg:top-20 lg:col-start-1 lg:row-span-4 lg:row-start-1 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
        {sidebar}
      </aside>
    </div>
  );
}
