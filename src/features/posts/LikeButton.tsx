import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/useAuth";
import { useLikePost } from "./queries";

interface LikeButtonProps {
  postId: string;
  liked: boolean;
  count: number;
}

export const LikeButton = ({ postId, liked, count }: LikeButtonProps) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const like = useLikePost(postId);
  // Show the answer we expect while the server is still being asked.
  const shown = like.isPending ? like.variables : liked;
  const total = count + Number(shown) - Number(liked);

  const toggle = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    like.mutate(!liked, { onError: (error) => toast.error(error.message) });
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggle}
      disabled={like.isPending}
      aria-pressed={shown}
      aria-label={`Like (${total})`}
      title={shown ? "Unlike" : "Like"}
      className={shown ? "text-pink-600" : ""}
    >
      <Heart className={`h-5 w-5 ${shown ? "fill-current" : ""}`} aria-hidden="true" />
      {total > 0 ? total : "Like"}
    </Button>
  );
};
