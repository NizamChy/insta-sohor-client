import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useAuth } from "@/features/auth/useAuth";
import {
  createPost,
  deletePost,
  fetchPost,
  fetchPostPage,
  PAGE_SIZE,
  updatePost,
  type PostValues,
} from "./api";
import { mergePages } from "./mergePages";

// The answer differs per login (isMine), so the user is part of every key.
const useViewer = () => useAuth().user?.uid ?? "guest";

export const usePostList = (search: string) => {
  const viewer = useViewer();
  return useInfiniteQuery({
    queryKey: ["posts", "list", viewer, search],
    queryFn: ({ pageParam }) => fetchPostPage(pageParam, search),
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) =>
      lastPage.posts.length === PAGE_SIZE && mergePages(pages).length < lastPage.total
        ? pages.length + 1
        : undefined,
    placeholderData: keepPreviousData,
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

export const useDeletePost = (id: string) => {
  const client = useQueryClient();
  return useMutation({
    mutationFn: () => deletePost(id),
    onSuccess: () => {
      // Mark the lists as old without asking again for the post that is gone.
      client.invalidateQueries({ queryKey: ["posts"], refetchType: "none" });
      client.removeQueries({ queryKey: ["private", "wishlist"] });
    },
  });
};
