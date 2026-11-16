import { z } from "zod";

export const userSummarySchema = z.object({
  id: z.number(),
  login: z.string(),
  avatar_url: z.string(),
  html_url: z.string(),
  type: z.string(),
});

export const searchResponseSchema = z.object({
  total_count: z.number(),
  items: z.array(userSummarySchema),
});

export const userDetailSchema = z.object({
  login: z.string(),
  name: z.string().nullable(),
  avatar_url: z.string(),
  html_url: z.string(),
  bio: z.string().nullable(),
  location: z.string().nullable(),
  followers: z.number(),
  following: z.number(),
  public_repos: z.number(),
});

export type UserSummary = z.infer<typeof userSummarySchema>;
export type SearchResponse = z.infer<typeof searchResponseSchema>;
export type UserDetail = z.infer<typeof userDetailSchema>;