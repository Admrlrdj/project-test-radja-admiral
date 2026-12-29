import { Suspense } from "react";
import IdeasContent from "@/components/IdeasContent";
import { PostCardSkeleton } from "@/components/PostCard";

function IdeasPageFallback() {
  return (
    <main className="flex-1 bg-white pb-16 sm:pb-20">
      <div className="h-[300px] w-full animate-pulse bg-neutral-200 [clip-path:polygon(0_0,100%_0,100%_84%,0_100%)] sm:h-[400px] sm:[clip-path:polygon(0_0,100%_0,100%_76%,0_100%)]" />
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <div
          role="status"
          aria-busy="true"
          aria-label="Loading ideas page"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4"
        >
          {Array.from({ length: 8 }).map((_, idx) => (
            <PostCardSkeleton key={idx} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default function IdeasPage() {
  return (
    <Suspense fallback={<IdeasPageFallback />}>
      <IdeasContent />
    </Suspense>
  );
}
