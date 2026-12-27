import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/useAuth";
import { fetchWishlist, removeFromWishlist, saveToWishlist } from "./api";

export const useWishlist = () => {
  const viewer = useAuth().user?.uid;
  return useQuery({ queryKey: ["private", "wishlist", viewer], queryFn: fetchWishlist });
};

const useRefreshWishlist = () => {
  const client = useQueryClient();
  return () => client.invalidateQueries({ queryKey: ["private", "wishlist"] });
};

export const useSaveToWishlist = () =>
  useMutation({ mutationFn: saveToWishlist, onSuccess: useRefreshWishlist() });

export const useRemoveFromWishlist = () =>
  useMutation({ mutationFn: removeFromWishlist, onSuccess: useRefreshWishlist() });
