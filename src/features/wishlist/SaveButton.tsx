import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/useAuth";
import { useSaveToWishlist } from "./queries";

export const SaveButton = ({ postId }: { postId: string }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const save = useSaveToWishlist();

  const handleClick = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    save.mutate(postId, {
      onSuccess: ({ alreadyAdded }) =>
        alreadyAdded
          ? toast.info("This post is already in your wishlist.")
          : toast.success("Post added to your wishlist."),
      onError: (error) => toast.error(error.message),
    });
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleClick}
      disabled={save.isPending}
      aria-label="Add to wishlist"
      title="Add to wishlist"
      className="text-pink-600"
    >
      <Heart className="h-6 w-6" aria-hidden="true" />
    </Button>
  );
};
