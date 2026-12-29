"use client";

import { useState } from "react";
import type { IdeaItem } from "@/types/idea";

interface PostCardProps {
  idea: IdeaItem;
}

function formatPublishedDate(rawDate: string): string {
  const parsed = new Date(rawDate.replace(" ", "T"));
  if (Number.isNaN(parsed.getTime())) return rawDate;

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
    .format(parsed)
    .toUpperCase();
}

const LEGACY_ASSET_HOST = "https://assets.suitdev.com/";
const ACTIVE_ASSET_HOST = "https://suitmedia.static-assets.id/";

function resolveImageCandidates(idea: IdeaItem): string[] {
  const rawUrls = [
    idea.medium_image?.[0]?.url,
    idea.small_image?.[0]?.url,
  ].filter((url): url is string => Boolean(url));

  // Suitmedia's test API still returns legacy assets.suitdev.com URLs (403);
  // prefer the active suitmedia.static-assets.id CDN mirror first.
  const ordered: string[] = [];
  for (const url of rawUrls) {
    if (url.startsWith(LEGACY_ASSET_HOST)) {
      ordered.push(url.replace(LEGACY_ASSET_HOST, ACTIVE_ASSET_HOST));
    }
    ordered.push(url);
  }

  return Array.from(new Set(ordered));
}

export default function PostCard({ idea }: PostCardProps) {
  const candidates = resolveImageCandidates(idea);

  const [imageIndex, setImageIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  const activeImageUrl = candidates[imageIndex];

  const handleImageError = () => {
    setImageLoaded(false);
    setImageIndex((prev) => prev + 1);
  };

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-neutral-200/90 bg-white shadow-xs transition-shadow duration-200 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
        {activeImageUrl ? (
          <>
            {!imageLoaded && (
              <div
                aria-hidden="true"
                className="absolute inset-0 animate-pulse bg-neutral-200"
              />
            )}
            {/* Native img preserves explicit lazy loading and fallback across external Suitmedia asset URLs. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeImageUrl}
              alt={idea.title}
              width={400}
              height={300}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onLoad={() => setImageLoaded(true)}
              onError={handleImageError}
              className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F7F5F2] px-4 text-center text-neutral-600">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-7 w-7 text-neutral-500"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 16l5-5 4 4 3-3 6 6" />
              <circle cx="8.5" cy="9.5" r="1.25" />
            </svg>
            <span className="text-xs font-medium">Preview image unavailable</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <time
          dateTime={idea.published_at}
          className="text-xs font-medium tracking-wide text-neutral-600"
        >
          {formatPublishedDate(idea.published_at)}
        </time>

        <h2
          title={idea.title}
          className="mt-1.5 line-clamp-3 text-base font-semibold leading-snug text-neutral-900"
        >
          {idea.title}
        </h2>
      </div>
    </article>
  );
}

export function PostCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-lg border border-neutral-200/90 bg-white shadow-xs"
    >
      <div className="aspect-[4/3] w-full animate-pulse bg-neutral-200" />
      <div className="space-y-2.5 p-4 sm:p-5">
        <div className="h-3 w-28 animate-pulse rounded bg-neutral-200" />
        <div className="h-4 w-full animate-pulse rounded bg-neutral-200" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-neutral-200" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-neutral-200" />
      </div>
    </div>
  );
}
