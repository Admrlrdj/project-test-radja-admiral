"use client";

import { useRef } from "react";
import Banner from "@/components/Banner";
import ListControls from "@/components/ListControls";
import Pagination from "@/components/Pagination";
import PostCard, { PostCardSkeleton } from "@/components/PostCard";
import { useIdeasQuery } from "@/hooks/useIdeasQuery";

const CMS_BANNER_DATA = {
  title: "Ideas",
  subtitle: "Where all our great things begin",
  imageUrl:
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80",
  imageAlt: "Digital team collaborating around laptops in a studio workspace",
};

export default function IdeasContent() {
  const listSectionRef = useRef<HTMLElement>(null);
  const {
    items,
    meta,
    query,
    isLoading,
    error,
    setPage,
    setSize,
    setSort,
    resetFilters,
    retry,
  } = useIdeasQuery();

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    listSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className="flex-1 bg-white pb-16 sm:pb-20">
      <Banner
        title={CMS_BANNER_DATA.title}
        subtitle={CMS_BANNER_DATA.subtitle}
        imageUrl={CMS_BANNER_DATA.imageUrl}
        imageAlt={CMS_BANNER_DATA.imageAlt}
      />

      <section
        ref={listSectionRef}
        aria-label="Ideas articles"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8"
      >
        <ListControls
          from={meta?.from ?? 0}
          to={meta?.to ?? 0}
          total={meta?.total ?? 0}
          size={query.size}
          sort={query.sort}
          isLoading={isLoading}
          onSizeChange={setSize}
          onSortChange={setSort}
        />

        {error ? (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-6 py-10 text-center"
          >
            <h2 className="text-base font-semibold text-red-900">
              Could not load articles
            </h2>
            <p className="mt-1 text-sm text-red-800">{error}</p>
            <button
              type="button"
              onClick={retry}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#C94A00] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#a93d00] active:bg-[#8e3300]"
            >
              Retry loading posts
            </button>
          </div>
        ) : isLoading ? (
          <div
            role="status"
            aria-busy="true"
            aria-label="Loading ideas articles"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4"
          >
            {Array.from({ length: Math.min(query.size, 12) }).map((_, idx) => (
              <PostCardSkeleton key={idx} />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div
            role="status"
            className="rounded-lg border border-neutral-200 bg-[#F7F5F2] px-6 py-12 text-center"
          >
            <h2 className="text-base font-semibold text-neutral-900">
              No articles on this page
            </h2>
            <p className="mt-1 text-sm text-neutral-600">
              Try returning to the first page with default sort settings.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#C94A00] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#a93d00]"
            >
              Reset to page 1
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((idea) => (
                <PostCard key={idea.id} idea={idea} />
              ))}
            </div>

            {meta && (
              <Pagination
                currentPage={meta.current_page}
                lastPage={meta.last_page}
                onPageChange={handlePageChange}
              />
            )}
          </>
        )}
      </section>
    </main>
  );
}
