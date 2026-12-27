import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/useAuth";
import { addComment, deleteComment, fetchComments } from "./api";

export const useComments = (postId?: string) => {
  const viewer = useAuth().user?.uid ?? "guest";
  return useQuery({
    queryKey: ["comments", postId ?? "all", viewer],
    queryFn: () => fetchComments(postId),
  });
};

const useRefreshComments = () => {
  const client = useQueryClient();
  // Post cards show how many comments they have.
  return () => {
    client.invalidateQueries({ queryKey: ["posts"] });
    return client.invalidateQueries({ queryKey: ["comments"] });
  };
};

export const useAddComment = (postId: string) =>
  useMutation({ mutationFn: (text: string) => addComment(postId, text), onSuccess: useRefreshComments() });

export const useDeleteComment = () =>
  useMutation({ mutationFn: deleteComment, onSuccess: useRefreshComments() });
