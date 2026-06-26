import { NextResponse } from "next/server";
import type { DataSource } from "@/lib/birdeye";

export function jsonWithSource<T>(data: T, source: DataSource, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: {
      "X-Data-Source": source,
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
    },
  });
}

export function jsonError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}
