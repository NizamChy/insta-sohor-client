import { api } from "@/lib/api";
import type { PostValues } from "./schema";
import type { Post, PostPage } from "./types";

export const PAGE_SIZE = 9;

export interface PageParams {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
}

export const fetchPostPage = ({ page = 1, limit = PAGE_SIZE, category = "All", search = "" }: PageParams) =>
  api<PostPage>(
    `/allposts?${new URLSearchParams({ page: String(page), limit: String(limit), category, search })}`,
  );

export const fetchAllPosts = () => api<Post[]>("/allposts");
export const fetchPost = (id: string) => api<Post>(`/allposts/${encodeURIComponent(id)}`);
export const createPost = (body: PostValues) =>
  api<{ insertedId: string }>("/allposts", { method: "POST", body });
export const updatePost = (id: string, body: PostValues) =>
  api(`/allposts/${encodeURIComponent(id)}`, { method: "PUT", body });
export const deletePost = (id: string) => api(`/allposts/${encodeURIComponent(id)}`, { method: "DELETE" });
