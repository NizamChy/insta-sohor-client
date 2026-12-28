import { api } from "@/lib/api";
import { uploadImage } from "@/lib/uploadImage";
import type { PostPage } from "@/features/posts/types";
import type { ProfileValues } from "./schema";

export interface Profile {
  username: string | null;
  name: string;
  photo: string;
  bio: string;
  createdAt: string;
}

// Only GET /me says isAdmin; the update responses leave it out.
export type Me = Profile & { isAdmin: boolean };

export type PublicProfile = Profile & {
  isMe: boolean;
  isFollowing: boolean;
  followerCount: number;
  followingCount: number;
};

// All that is sent when either side has blocked the other.
export type BlockedProfile = { blocked: true; blockedByMe: boolean };

const userPath = (username: string) => `/users/${encodeURIComponent(username)}`;

export const fetchMe = () => api<Me>("/me");
export const updateMe = (body: Partial<ProfileValues> & { photo?: string }) =>
  api<Profile>("/me", { method: "PATCH", body });
export const fetchProfile = (username: string) => api<PublicProfile | BlockedProfile>(userPath(username));
export const fetchUserPosts = (username: string, page: number) =>
  api<PostPage>(`${userPath(username)}/posts?page=${page}`);

export const setFollow = (username: string, follow: boolean) =>
  api(`${userPath(username)}/follow`, { method: follow ? "PUT" : "DELETE" });

export const blockUser = (username: string) => api(`${userPath(username)}/block`, { method: "PUT" });
export const unblockUser = (username: string) => api(`${userPath(username)}/block`, { method: "DELETE" });

// Works before the email is verified, so it can run during sign-up.
export const saveBasics = (body: { name?: string; photo?: string }) =>
  api<Profile>("/me/basics", { method: "PUT", body });

export const uploadAvatar = async (image: Blob) =>
  saveBasics({ photo: await uploadImage("/me/avatar/signature", image) });
