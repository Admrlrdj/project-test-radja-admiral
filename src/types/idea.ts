export type SortOption = "-published_at" | "published_at";
export type PageSizeOption = 10 | 20 | 50;

export const PAGE_SIZE_OPTIONS: readonly PageSizeOption[] = [10, 20, 50] as const;

export const SORT_OPTIONS: readonly { label: string; value: SortOption }[] = [
  { label: "Newest", value: "-published_at" },
  { label: "Oldest", value: "published_at" },
] as const;

export interface IdeaImage {
  id: number;
  mime: string;
  file_name: string;
  url: string;
}

export interface IdeaItem {
  id: number;
  slug: string;
  title: string;
  published_at: string;
  small_image: IdeaImage[];
  medium_image: IdeaImage[];
}

export interface IdeasMeta {
  current_page: number;
  from: number | null;
  to: number | null;
  last_page: number;
  per_page: number;
  total: number;
}

export interface IdeasResponse {
  data: IdeaItem[];
  meta: IdeasMeta;
}

export interface IdeasQueryParams {
  page: number;
  size: PageSizeOption;
  sort: SortOption;
}
