"use client";

interface PaginationProps {
  currentPage: number;
  lastPage: number;
  onPageChange: (page: number) => void;
}

const MAX_VISIBLE_PAGES = 5;

function getVisiblePages(currentPage: number, lastPage: number): number[] {
  const half = Math.floor(MAX_VISIBLE_PAGES / 2);
  let start = Math.max(1, currentPage - half);
  const end = Math.min(lastPage, start + MAX_VISIBLE_PAGES - 1);
  start = Math.max(1, end - MAX_VISIBLE_PAGES + 1);

  const pages: number[] = [];
  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }
  return pages;
}

export default function Pagination({
  currentPage,
  lastPage,
  onPageChange,
}: PaginationProps) {
  if (lastPage <= 1) return null;

  const pages = getVisiblePages(currentPage, lastPage);
  const isFirst = currentPage <= 1;
  const isLast = currentPage >= lastPage;

  const navBtnClass =
    "inline-flex h-11 min-w-11 items-center justify-center rounded-md border border-transparent text-neutral-700 transition-colors hover:border-neutral-200 hover:bg-neutral-100 active:bg-neutral-200 disabled:pointer-events-none disabled:opacity-35 sm:h-10 sm:min-w-10";

  return (
    <nav
      aria-label="Pagination"
      className="mt-12 flex flex-wrap items-center justify-center gap-1.5"
    >
      <button
        type="button"
        onClick={() => onPageChange(1)}
        disabled={isFirst}
        aria-label="First page"
        className={navBtnClass}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path d="M11 15l-5-5 5-5M16 15l-5-5 5-5" />
        </svg>
      </button>

      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={isFirst}
        aria-label="Previous page"
        className={navBtnClass}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path d="M12.5 15l-5-5 5-5" />
        </svg>
      </button>

      {pages.map((page) => {
        const isActive = page === currentPage;
        return (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={isActive ? "page" : undefined}
            aria-label={`Page ${page}`}
            className={`inline-flex h-11 min-w-11 items-center justify-center rounded-md px-2.5 text-sm transition-colors sm:h-10 sm:min-w-10 ${
              isActive
                ? "bg-[#C94A00] font-semibold text-white"
                : "border border-transparent font-medium text-neutral-700 hover:border-neutral-200 hover:bg-neutral-100 active:bg-neutral-200"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={isLast}
        aria-label="Next page"
        className={navBtnClass}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path d="M7.5 5l5 5-5 5" />
        </svg>
      </button>

      <button
        type="button"
        onClick={() => onPageChange(lastPage)}
        disabled={isLast}
        aria-label="Last page"
        className={navBtnClass}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path d="M9 5l5 5-5 5M4 5l5 5-5 5" />
        </svg>
      </button>
    </nav>
  );
}
