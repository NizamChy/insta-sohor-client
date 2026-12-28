import type { MouseEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useAuth } from "@/features/auth/useAuth";
import { useBlock } from "./queries";

export const BlockButton = ({ username, blocking }: { username: string; blocking: boolean }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const block = useBlock(username);

  // preventDefault also keeps the confirm dialog from opening.
  const needsLogin = (event: MouseEvent) => {
    if (user) return false;
    event.preventDefault();
    navigate("/login", { state: location.pathname });
    return true;
  };

  if (blocking)
    return (
      <Button
        size="sm"
        variant="outline"
        className="mt-2"
        disabled={block.isPending}
        onClick={(event) => {
          if (!needsLogin(event)) block.mutate(false);
        }}
      >
        Unblock
      </Button>
    );

  return (
    <ConfirmDialog
      title="Block this user?"
      description="You won't see each other's profile, posts or comments. You can unblock them from their profile."
      confirmLabel="Yes, block"
      onConfirm={() => block.mutate(true)}
      trigger={
        <Button
          size="sm"
          variant="destructiveOutline"
          className="mt-2"
          disabled={block.isPending}
          onClick={needsLogin}
        >
          Block
        </Button>
      }
    />
  );
};
