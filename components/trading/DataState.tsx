import type { ReactNode } from "react";
import { AlertCircle, Inbox } from "lucide-react";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";

type DataStateProps = {
  loading?: boolean;
  error?: string | null;
  empty?: boolean;
  emptyMessage?: string;
  loadingMessage?: string;
  className?: string;
  children: ReactNode;
};

export function DataState({
  loading = false,
  error = null,
  empty = false,
  emptyMessage = "No data available.",
  loadingMessage = "Loading…",
  className,
  children,
}: DataStateProps) {
  if (loading) {
    return (
      <div
        className={cn(
          "space-y-3 rounded-xl border border-white/10 bg-black/20 p-4",
          className,
        )}
        aria-busy
        aria-label={loadingMessage}
      >
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-4/5" />
        <p className="sr-only">{loadingMessage}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className={cn(
          "flex min-h-32 flex-col items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/5 p-6 text-sm text-red-300",
          className,
        )}
      >
        <AlertCircle className="h-5 w-5" />
        <span>{error}</span>
      </div>
    );
  }

  if (empty) {
    return (
      <div
        className={cn(
          "flex min-h-32 flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-black/20 p-6 text-sm text-zinc-500",
          className,
        )}
      >
        <Inbox className="h-5 w-5" />
        <span>{emptyMessage}</span>
      </div>
    );
  }

  return <>{children}</>;
}

type SectionCardProps = {
  title: string;
  badge?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function SectionCard({
  title,
  badge,
  action,
  children,
  className,
}: SectionCardProps) {
  return (
    <section className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">
            {title}
          </h2>
          {badge}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function DataSourceBadge({ source }: { source?: "birdeye" | "mock" }) {
  if (!source) return null;

  const isLive = source === "birdeye";

  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide",
        isLive
          ? "bg-[#39ff14]/10 text-[#39ff14]"
          : "bg-zinc-800 text-zinc-500",
      )}
    >
      {isLive ? "Live" : "Mock"}
    </span>
  );
}
