import { api } from "@/lib/api";
import { uploadImage } from "@/lib/uploadImage";
import type { Post, PostPage } from "./types";

export const PAGE_SIZE = 9;

export type Feed = "all" | "following";

export type PostValues = Pick<Post, "text" | "image">;

export const fetchPostPage = (page: number, search: string, feed: Feed) =>
  api<PostPage>(
    `/allposts?${new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE), search, feed })}`,
  );

export const fetchPost = (id: string) => api<Post>(`/allposts/${encodeURIComponent(id)}`);
export const createPost = (body: PostValues) =>
  api<{ insertedId: string }>("/allposts", { method: "POST", body });
export const updatePost = (id: string, body: PostValues) =>
  api(`/allposts/${encodeURIComponent(id)}`, { method: "PUT", body });
export const deletePost = (id: string) => api(`/allposts/${encodeURIComponent(id)}`, { method: "DELETE" });
export const setLike = (id: string, liked: boolean) =>
  api<{ likeCount: number; likedByMe: boolean }>(`/allposts/${encodeURIComponent(id)}/like`, {
    method: liked ? "PUT" : "DELETE",
  });
export const uploadPostPhoto = (image: Blob) => uploadImage("/allposts/photo/signature", image);
