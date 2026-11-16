import { searchResponseSchema, userDetailSchema } from "./schemas";
import type { SearchResponse, UserDetail } from "./schemas";

const API = "https://api.github.com";
export const PER_PAGE = 12;

async function getJson(url: string): Promise<unknown> {
  const res = await fetch(url, {
    headers: { Accept: "application/vnd.github+json" },
  });

  if (!res.ok) {
    if (res.status === 403 || res.status === 429) {
      throw new Error("GitHub rate limit reached. Wait a minute and try again.");
    }
    if (res.status === 404) throw new Error("User not found.");
    throw new Error(`GitHub request failed (${res.status}).`);
  }

  return res.json();
}

export async function searchUsers(query: string, page: number): Promise<SearchResponse> {
  const q = encodeURIComponent(query);
  const json = await getJson(
    `${API}/search/users?q=${q}&per_page=${PER_PAGE}&page=${page}`
  );
  // Zod checks the response shape at runtime
  return searchResponseSchema.parse(json);
}

export async function getUser(login: string): Promise<UserDetail> {
  const json = await getJson(`${API}/users/${encodeURIComponent(login)}`);
  return userDetailSchema.parse(json);
}