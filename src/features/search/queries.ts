import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/useAuth";
import { fetchUserSearch } from "./api";

export const userSearchQuery = (q: string, viewer: string) => ({
  // Blocks differ per login, so the user is part of the key.
  queryKey: ["users", "search", viewer, q],
  queryFn: () => fetchUserSearch(q),
  // The server answers nothing for shorter text.
  enabled: q.trim().length >= 2,
  placeholderData: keepPreviousData,
});

export const useUserSearch = (q: string) => useQuery(userSearchQuery(q, useAuth().user?.uid ?? "guest"));
