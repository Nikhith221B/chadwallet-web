import { fetchTrendingTokens } from "@/lib/birdeye";
import { jsonWithSource } from "@/lib/api-response";

export async function GET() {
  const { tokens, source } = await fetchTrendingTokens();
  return jsonWithSource(tokens, source);
}
