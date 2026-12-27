import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/useAuth";
import {
  createPost,
  deletePost,
  fetchPost,
  fetchPostPage,
  PAGE_SIZE,
  setLike,
  updatePost,
  type Feed,
  type PostValues,
} from "./api";
import { mergePages } from "./mergePages";

// The answer differs per login (isMine), so the user is part of every key.
const useViewer = () => useAuth().user?.uid ?? "guest";

export const usePostList = (search: string, feed: Feed, enabled: boolean) => {
  const viewer = useViewer();
  return useInfiniteQuery({
    queryKey: ["posts", "list", viewer, feed, search],
    queryFn: ({ pageParam }) => fetchPostPage(pageParam, search, feed),
    enabled,
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) =>
      lastPage.posts.length === PAGE_SIZE && mergePages(pages).length < lastPage.total
        ? pages.length + 1
        : undefined,
    // Keep the old list while searching, but never show one tab's posts under the other.
    placeholderData: (previous, query) => (query?.queryKey[3] === feed ? previous : undefined),
  });
};

export const usePost = (id: string) => {
  const viewer = useViewer();
  return useQuery({ queryKey: ["posts", "one", id, viewer], queryFn: () => fetchPost(id) });
};

const useRefreshPosts = () => {
  const client = useQueryClient();
  return () => client.invalidateQueries({ queryKey: ["posts"] });
};

export const useCreatePost = () => useMutation({ mutationFn: createPost, onSuccess: useRefreshPosts() });

export const useUpdatePost = (id: string) =>
  useMutation({ mutationFn: (values: PostValues) => updatePost(id, values), onSuccess: useRefreshPosts() });

// Returning the refresh keeps the button pending until the new count is on screen.
export const useLikePost = (id: string) => {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (liked: boolean) => setLike(id, liked),
    onSuccess: () => client.invalidateQueries({ queryKey: ["posts"] }),
  });
};

export const useDeletePost = (id: string) => {
  const client = useQueryClient();
  return useMutation({
    mutationFn: () => deletePost(id),
    onSuccess: () => {
      // Lists on screen reload at once. The deleted post itself is not asked for again.
      client.invalidateQueries({ queryKey: ["posts", "one"], refetchType: "none" });
      client.invalidateQueries({ queryKey: ["posts", "list"] });
      client.invalidateQueries({ queryKey: ["posts", "user"] });
      client.removeQueries({ queryKey: ["private", "wishlist"] });
    },
  });
};
