import type { TrendingToken } from "@/types/token";
import { fetchTrendingTokens } from "@/lib/birdeye";

function getSiteOrigin() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return `http://localhost:${process.env.PORT ?? "3000"}`;
}

/** Fetch trending tokens via the internal API route (ISR-friendly). */
export async function fetchTrendingFromApi(): Promise<{
  tokens: TrendingToken[];
  source: "birdeye" | "mock";
}> {
  try {
    const response = await fetch(`${getSiteOrigin()}/api/tokens/trending`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return fetchTrendingTokens();
    }

    const sourceHeader = response.headers.get("X-Data-Source");
    const tokens = (await response.json()) as TrendingToken[];

    if (tokens.length === 0) {
      return fetchTrendingTokens();
    }

    return {
      tokens,
      source: sourceHeader === "birdeye" ? "birdeye" : "mock",
    };
  } catch {
    return fetchTrendingTokens();
  }
}
