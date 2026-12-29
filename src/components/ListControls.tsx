"use client";

import {
  PAGE_SIZE_OPTIONS,
  SORT_OPTIONS,
  type PageSizeOption,
  type SortOption,
} from "@/types/idea";

interface ListControlsProps {
  from: number;
  to: number;
  total: number;
  size: PageSizeOption;
  sort: SortOption;
  isLoading: boolean;
  onSizeChange: (size: PageSizeOption) => void;
  onSortChange: (sort: SortOption) => void;
}

export default function ListControls({
  from,
  to,
  total,
  size,
  sort,
  isLoading,
  onSizeChange,
  onSortChange,
}: ListControlsProps) {
  const statusText = isLoading
    ? "Loading articles..."
    : total > 0
      ? `Showing ${from} - ${to} of ${total}`
      : "Showing 0 of 0";

  return (
    <div className="mb-8 flex flex-col gap-4 border-b border-neutral-200/80 pb-6 md:flex-row md:items-center md:justify-between">
      <p
        aria-live="polite"
        className="text-sm font-medium text-neutral-700"
      >
        {statusText}
      </p>

      <div className="flex flex-wrap items-center gap-4 sm:gap-6">
        <div className="flex items-center gap-2.5">
          <label
            htmlFor="page-size-select"
            className="text-sm font-medium text-neutral-700"
          >
            Show per page:
          </label>
          <select
            id="page-size-select"
            value={size}
            onChange={(e) =>
              onSizeChange(Number(e.target.value) as PageSizeOption)
            }
            className="min-w-[92px] rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-sm leading-5 font-medium text-neutral-900 transition-colors hover:border-neutral-400"
          >
            {PAGE_SIZE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2.5">
          <label
            htmlFor="sort-by-select"
            className="text-sm font-medium text-neutral-700"
          >
            Sort by:
          </label>
          <select
            id="sort-by-select"
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="min-w-[128px] rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-sm leading-5 font-medium text-neutral-900 transition-colors hover:border-neutral-400"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
