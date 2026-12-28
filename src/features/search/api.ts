import { api } from "@/lib/api";

// What the server says about another user. A photo or bio that was never set is left out.
export interface PublicUser {
  username: string;
  name: string;
  photo?: string;
  bio?: string;
  createdAt: string;
}

export const fetchUserSearch = (q: string, page = 1) =>
  api<{ users: PublicUser[]; total: number }>(`/users?${new URLSearchParams({ q, page: String(page) })}`);
