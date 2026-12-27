import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/useAuth";
import { useFollow } from "./queries";

export const FollowButton = ({ username, following }: { username: string; following: boolean }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const follow = useFollow(username);

  const toggle = () => {
    if (!user) {
      navigate("/login", { state: location.pathname });
      return;
    }
    follow.mutate(!following, { onError: (error) => toast.error(error.message) });
  };

  return (
    <Button
      size="sm"
      variant={following ? "outline" : "default"}
      className="mt-2"
      aria-pressed={following}
      disabled={follow.isPending}
      onClick={toggle}
    >
      {following ? "Following" : "Follow"}
    </Button>
  );
};
