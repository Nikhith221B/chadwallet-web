import { SafeImage } from "@/components/ui/SafeImage";
import { BRAND_ASSETS } from "@/lib/constants";

export function TokenSocialStrip() {
  return (
    <div className="rounded-xl border border-white/10 bg-black/20 p-3">
      <p className="fomo-label text-zinc-500">Social pulse</p>
      <div className="mt-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-white">Top traders watching</p>
          <div className="mt-2 flex -space-x-2">
            {["AK", "LX", "JW", "NM"].map((initial) => (
              <span
                key={initial}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-black bg-zinc-800 text-[10px] font-semibold text-zinc-300"
              >
                {initial}
              </span>
            ))}
          </div>
        </div>
        <div className="relative h-14 w-14 overflow-hidden rounded-xl border border-white/10">
          <SafeImage
            src={BRAND_ASSETS.appStore.kol}
            alt="KOL thesis preview"
            width={56}
            height={56}
            className="h-full w-full object-cover"
            unoptimized
            fallbackLabel="KOL"
            fallbackClassName="h-14 w-14"
          />
        </div>
      </div>
      <p className="mt-3 text-xs text-zinc-400">
        Thesis momentum is building around this token&apos;s latest breakout.
      </p>
    </div>
  );
}
