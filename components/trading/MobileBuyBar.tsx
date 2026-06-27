"use client";

import { ArrowUpRight } from "lucide-react";

type MobileBuyBarProps = {
  symbol: string;
};

export function MobileBuyBar({ symbol }: MobileBuyBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#050505]/95 p-3 backdrop-blur-xl lg:hidden">
      <a
        href="#swap-panel"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#39ff14] px-4 py-3 text-sm font-semibold text-black"
      >
        Buy {symbol}
        <ArrowUpRight className="h-4 w-4" />
      </a>
    </div>
  );
}
