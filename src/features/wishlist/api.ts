import type { Post } from "@/features/posts/types";
import { api } from "@/lib/api";

// A saved copy of a post, with its own id.
export type WishlistItem = Post & { postId: string };

export const fetchWishlist = () => api<WishlistItem[]>("/wishlist");
export const saveToWishlist = (postId: string) =>
  api<{ alreadyAdded?: boolean }>("/wishlist", { method: "POST", body: { postId } });
export const removeFromWishlist = (id: string) =>
  api(`/wishlist/${encodeURIComponent(id)}`, { method: "DELETE" });
