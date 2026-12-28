import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/features/auth/useAuth";
import { mergePages } from "@/features/posts/mergePages";
import {
  blockUser,
  fetchMe,
  fetchProfile,
  fetchUserPosts,
  setFollow,
  unblockUser,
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

// A block hides each side from the other everywhere, so whatever may show them is asked for again.
export const blockMutation = (client: QueryClient, username: string) => ({
  mutationFn: (block: boolean) => (block ? blockUser(username) : unblockUser(username)),
  onSuccess: () => {
    // Off screen it is dropped, not just marked old, so it cannot flash up before the reload.
    client.removeQueries({ queryKey: ["posts"], type: "inactive" });
    client.removeQueries({ queryKey: ["comments"], type: "inactive" });
    client.removeQueries({ queryKey: ["private", "wishlist"] });
    // The navbar box keeps watching its last search, so an old answer is dropped, not marked old.
    client.removeQueries({ queryKey: ["users", "search"] });
    client.invalidateQueries({ queryKey: ["posts"] });
    client.invalidateQueries({ queryKey: ["comments"] });
    return client.invalidateQueries({ queryKey: ["profile"] });
  },
  onError: (error: Error) => {
    toast.error(error.message);
  },
});

export const useBlock = (username: string) => useMutation(blockMutation(useQueryClient(), username));

export const blockedMessage = (blockedByMe: boolean) =>
  blockedByMe ? "You blocked this user" : "This profile isn't available";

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
