import { api } from "@/lib/api";
import type { PostPage } from "@/features/posts/types";
import type { ProfileValues } from "./schema";

export interface Profile {
  username: string | null;
  name: string;
  photo: string;
  bio: string;
  createdAt: string;
}

export type PublicProfile = Profile & { isMe: boolean };

interface UploadTicket {
  uploadUrl: string;
  fields: Record<string, string>;
}

const userPath = (username: string) => `/users/${encodeURIComponent(username)}`;

export const fetchMe = () => api<Profile>("/me");
export const updateMe = (body: Partial<ProfileValues> & { photo?: string }) =>
  api<Profile>("/me", { method: "PATCH", body });
export const fetchProfile = (username: string) => api<PublicProfile>(userPath(username));
export const fetchUserPosts = (username: string, page: number) =>
  api<PostPage>(`${userPath(username)}/posts?page=${page}`);

// The file goes straight to Cloudinary; our server only signs the request.
export async function uploadAvatar(image: Blob) {
  const { uploadUrl, fields } = await api<UploadTicket>("/me/avatar/signature", { method: "POST" });
  const form = new FormData();
  Object.entries(fields).forEach(([key, value]) => form.append(key, value));
  form.append("file", image);
  const response = await fetch(uploadUrl, { method: "POST", body: form }).catch(() => null);
  const data = (await response?.json().catch(() => null)) as { secure_url?: string } | null;
  if (!response?.ok || !data?.secure_url) throw new Error("The photo could not be uploaded");
  return updateMe({ photo: data.secure_url });
}
