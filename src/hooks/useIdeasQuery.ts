"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { fetchIdeas } from "@/services/ideasApi";
import {
  PAGE_SIZE_OPTIONS,
  type IdeaItem,
  type IdeasMeta,
  type IdeasQueryParams,
  type PageSizeOption,
  type SortOption,
} from "@/types/idea";

const DEFAULT_QUERY: IdeasQueryParams = {
  page: 1,
  size: 10,
  sort: "-published_at",
};

interface FetchResultState {
  key: string;
  items: IdeaItem[];
  meta: IdeasMeta | null;
  error: string | null;
}

function parsePage(raw: string | null): number {
  const parsed = Number(raw);
  return Number.isInteger(parsed) && parsed >= 1 ? parsed : DEFAULT_QUERY.page;
}

function parseSize(raw: string | null): PageSizeOption {
  const parsed = Number(raw) as PageSizeOption;
  return PAGE_SIZE_OPTIONS.includes(parsed) ? parsed : DEFAULT_QUERY.size;
}

function parseSort(raw: string | null): SortOption {
  return raw === "published_at" || raw === "-published_at"
    ? raw
    : DEFAULT_QUERY.sort;
}

function buildQueryString(params: IdeasQueryParams): string {
  const next = new URLSearchParams();
  next.set("page", String(params.page));
  next.set("size", String(params.size));
  next.set("sort", params.sort);
  return next.toString();
}

export function useIdeasQuery() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [reloadTick, setReloadTick] = useState(0);
  const [result, setResult] = useState<FetchResultState>({
    key: "",
    items: [],
    meta: null,
    error: null,
  });

  const query = useMemo<IdeasQueryParams>(
    () => ({
      page: parsePage(searchParams.get("page")),
      size: parseSize(searchParams.get("size")),
      sort: parseSort(searchParams.get("sort")),
    }),
    [searchParams],
  );

  const requestKey = `${query.page}-${query.size}-${query.sort}-${reloadTick}`;
  const isLoading = result.key !== requestKey;

  const updateQuery = useCallback(
    (next: Partial<IdeasQueryParams>, mode: "push" | "replace" = "push") => {
      const merged: IdeasQueryParams = { ...query, ...next };
      const href = `${pathname}?${buildQueryString(merged)}`;
      if (mode === "replace") {
        router.replace(href, { scroll: false });
      } else {
        router.push(href, { scroll: false });
      }
    },
    [pathname, query, router],
  );

  const setPage = useCallback(
    (page: number) => updateQuery({ page }),
    [updateQuery],
  );

  const setSize = useCallback(
    (size: PageSizeOption) => updateQuery({ size, page: 1 }),
    [updateQuery],
  );

  const setSort = useCallback(
    (sort: SortOption) => updateQuery({ sort, page: 1 }),
    [updateQuery],
  );

  const resetFilters = useCallback(
    () => updateQuery(DEFAULT_QUERY),
    [updateQuery],
  );

  const retry = useCallback(() => {
    setReloadTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchIdeas(query, controller.signal)
      .then((res) => {
        if (res.meta.last_page > 0 && query.page > res.meta.last_page) {
          updateQuery({ page: res.meta.last_page }, "replace");
          return;
        }

        setResult({
          key: requestKey,
          items: res.data,
          meta: res.meta,
          error: null,
        });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const message =
          err instanceof Error ? err.message : "Unable to load posts.";
        setResult({
          key: requestKey,
          items: [],
          meta: null,
          error: message,
        });
      });

    return () => controller.abort();
  }, [query, requestKey, updateQuery]);

  return {
    items: result.items,
    meta: result.meta,
    error: isLoading ? null : result.error,
    query,
    isLoading,
    setPage,
    setSize,
    setSort,
    resetFilters,
    retry,
  };
}
