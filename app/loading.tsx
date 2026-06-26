import { LandingHeader } from "@/components/landing/LandingHeader";
import { Skeleton } from "@/components/ui/Skeleton";

export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <LandingHeader />
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6">
        <Skeleton className="mx-auto h-12 w-2/3 max-w-xl" />
        <Skeleton className="mx-auto h-6 w-1/2 max-w-md" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-48 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
