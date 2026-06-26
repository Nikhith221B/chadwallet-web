import { Apple, Smartphone } from "lucide-react";
import { APP_LINKS } from "@/lib/constants";

export function DownloadButtons() {
  return (
    <div
      id="download"
      className="flex flex-wrap items-center justify-center gap-4"
    >
      <a
        href={APP_LINKS.ios}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
      >
        <Apple className="h-5 w-5" />
        <span>
          Download on
          <span className="block text-xs font-normal opacity-70">App Store</span>
        </span>
      </a>
      <a
        href={APP_LINKS.android}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-zinc-900/50 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#39ff14]/50 hover:text-[#39ff14]"
      >
        <Smartphone className="h-5 w-5" />
        <span>
          Get it on
          <span className="block text-xs font-normal text-zinc-400">
            Google Play
          </span>
        </span>
      </a>
    </div>
  );
}
