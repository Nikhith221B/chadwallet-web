import { LandingHeader } from "@/components/landing/LandingHeader";
import { Skeleton } from "@/components/ui/Skeleton";

export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <LandingHeader />
      <div className="border-y border-white/10 bg-black/60 px-4 py-3 sm:px-6">
        <Skeleton className="h-8 w-full rounded-full" />
      </div>
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6">
        <div className="space-y-4 text-center">
          <Skeleton className="mx-auto h-10 w-3/4 max-w-2xl" />
          <Skeleton className="mx-auto h-5 w-1/2 max-w-lg" />
          <div className="flex justify-center gap-3">
            <Skeleton className="h-10 w-36 rounded-full" />
            <Skeleton className="h-10 w-36 rounded-full" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-44 w-full rounded-2xl" />
          ))}
        </div>

        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-52 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
