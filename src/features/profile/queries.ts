import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";
import { useAuth } from "@/features/auth/useAuth";
import { mergePages } from "@/features/posts/mergePages";
import {
  fetchMe,
  fetchProfile,
  fetchUserPosts,
  setFollow,
  updateMe,
  uploadAvatar,
  type Me,
  type Profile,
} from "./api";

export const useMe = () => {
  const { user } = useAuth();
  return useQuery({ queryKey: ["private", "me", user?.uid], queryFn: fetchMe, enabled: Boolean(user) });
};

export const useProfile = (username: string) => {
  const viewer = useAuth().user?.uid ?? "guest";
  return useQuery({
    queryKey: ["profile", username, viewer],
    queryFn: () => fetchProfile(username),
  });
};

export const useUserPosts = (username: string) => {
  const viewer = useAuth().user?.uid ?? "guest";
  return useInfiniteQuery({
    queryKey: ["posts", "user", username, viewer],
    queryFn: ({ pageParam }) => fetchUserPosts(username, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) =>
      lastPage.posts.length && mergePages(pages).length < lastPage.total ? pages.length + 1 : undefined,
  });
};

// Returning the refresh keeps the button pending until the new state is on screen.
export const useFollow = (username: string) => {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (follow: boolean) => setFollow(username, follow),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ["posts", "list"] });
      return client.invalidateQueries({ queryKey: ["profile"] });
    },
  });
};

// Merged, not replaced: the update response has no isAdmin.
export const keepInMe = (client: QueryClient, uid: string | undefined, profile: Profile) =>
  client.setQueryData<Me>(["private", "me", uid], (me) => me && { ...me, ...profile });

// A new name or photo shows on posts and comments too, so those are asked for again.
const useApplyProfile = () => {
  const client = useQueryClient();
  const uid = useAuth().user?.uid;
  return (profile: Profile) => {
    keepInMe(client, uid, profile);
    for (const key of ["profile", "posts", "comments"]) client.invalidateQueries({ queryKey: [key] });
    client.invalidateQueries({ queryKey: ["private", "wishlist"] });
  };
};

export const useUpdateMe = () => useMutation({ mutationFn: updateMe, onSuccess: useApplyProfile() });
export const useUploadAvatar = () => useMutation({ mutationFn: uploadAvatar, onSuccess: useApplyProfile() });
