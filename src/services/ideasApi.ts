import type { IdeasQueryParams, IdeasResponse } from "@/types/idea";

const IDEAS_API_ENDPOINT = "/api/ideas";

export async function fetchIdeas(
  params: IdeasQueryParams,
  signal?: AbortSignal,
): Promise<IdeasResponse> {
  const query = new URLSearchParams();
  query.set("page[number]", String(params.page));
  query.set("page[size]", String(params.size));
  query.append("append[]", "small_image");
  query.append("append[]", "medium_image");
  query.set("sort", params.sort);

  const response = await fetch(`${IDEAS_API_ENDPOINT}?${query.toString()}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Unable to load ideas (HTTP ${response.status}).`);
  }

  return (await response.json()) as IdeasResponse;
}
