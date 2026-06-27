import { BRAND_ASSETS } from "@/lib/constants";
import { SafeImage } from "@/components/ui/SafeImage";

const features = [
  {
    label: "LEADERBOARD",
    title: "Become a legend, top the leaderboard",
    description:
      "Track the hottest movers and spot where ChadWallet traders are rotating next.",
    image: BRAND_ASSETS.appStore.portfolio,
  },
  {
    label: "FEED",
    title: "Discover and follow high-conviction flows",
    description:
      "Browse token momentum in seconds with a mobile-first social trading experience.",
    image: BRAND_ASSETS.appStore.discover,
  },
  {
    label: "ALERTS",
    title: "Real-time notifications on market heat",
    description:
      "Jump on trend shifts quickly with live token updates and watchlist-driven signals.",
    image: BRAND_ASSETS.appStore.token,
  },
  {
    label: "EASY ONBOARDING",
    title: "Create your account in seconds",
    description:
      "Google sign-in with embedded wallet setup keeps onboarding fast and simple.",
    image: BRAND_ASSETS.appStore.splash,
  },
  {
    label: "ONE CLICK TO BUY",
    title: "Swap faster when milliseconds matter",
    description:
      "Get quotes instantly and execute trades from a clean buy and sell flow.",
    image: BRAND_ASSETS.flow.buySell,
  },
];

export function FomoFeatureSections() {
  return (
    <section className="space-y-8 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-4 text-center">
        <p className="fomo-label text-[#39ff14]">never miss out again</p>
        <h2 className="fomo-display text-3xl font-bold text-white sm:text-4xl">
          the social-first trading experience
        </h2>
        <p className="mx-auto max-w-xl text-sm text-zinc-500 sm:text-base">
          join 500,000+ traders building their name on fomo-style momentum with ChadWallet.
        </p>
      </div>

      <div className="mx-auto max-w-7xl space-y-4">
        {features.map((feature, index) => (
          <article
            key={feature.label}
            className="fomo-card grid gap-6 p-5 sm:p-6 lg:grid-cols-2 lg:items-center"
          >
            <div className={index % 2 === 0 ? "order-1" : "order-1 lg:order-2"}>
              <p className="fomo-label mb-2 text-[#39ff14]">{feature.label}</p>
              <h3 className="text-2xl font-semibold text-white sm:text-3xl">
                {feature.title}
              </h3>
              <p className="mt-3 text-zinc-400">{feature.description}</p>
            </div>
            <div
              className={
                index % 2 === 0
                  ? "order-2 justify-self-center"
                  : "order-2 justify-self-center lg:order-1"
              }
            >
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-2">
                <SafeImage
                  src={feature.image}
                  alt={feature.title}
                  width={260}
                  height={520}
                  className="h-auto w-[210px] rounded-[1.25rem] object-cover sm:w-[240px]"
                  unoptimized
                  fallbackLabel="CW"
                  fallbackClassName="h-[420px] w-[210px] rounded-[1.25rem] sm:w-[240px]"
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
