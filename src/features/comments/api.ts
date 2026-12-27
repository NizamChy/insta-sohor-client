import { api } from "@/lib/api";

export interface Comment {
  _id: string;
  name: string;
  photo: string;
  authorUsername?: string;
  comment: string;
  timestamp: string;
  isMine: boolean;
}

export const fetchComments = (postId?: string) =>
  api<Comment[]>(postId ? `/comment?postId=${encodeURIComponent(postId)}` : "/comment");
export const addComment = (postId: string, comment: string) =>
  api<{ comment: Comment }>("/comment", { method: "POST", body: { postId, comment } });
export const deleteComment = (id: string) => api(`/comment/${encodeURIComponent(id)}`, { method: "DELETE" });
