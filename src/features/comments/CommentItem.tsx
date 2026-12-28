import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AuthorName } from "@/components/ui/author-name";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useAuth } from "@/features/auth/useAuth";
import { ReportMenu } from "@/features/reports/ReportMenu";
import { formatDate } from "@/lib/formatDate";
import type { Comment } from "./api";
import { useDeleteComment } from "./queries";

export const CommentItem = ({ comment, ownPost = false }: { comment: Comment; ownPost?: boolean }) => {
  const { user } = useAuth();
  const remove = useDeleteComment();

  return (
    <Card className="flex gap-3 p-3">
      <Avatar src={comment.photo} name={comment.name} />
      <div className="min-w-0 flex-1">
        <AuthorName name={comment.name} username={comment.authorUsername} />
        <p className="text-xs text-muted-foreground">{formatDate(comment.timestamp)}</p>
        <p className="mt-2 whitespace-pre-line break-words">{comment.comment}</p>
      </div>
      {user && (comment.isMine || ownPost) && (
        <ConfirmDialog
          title="Delete this comment?"
          confirmLabel="Yes, delete it"
          onConfirm={() => remove.mutate(comment._id, { onError: (error) => toast.error(error.message) })}
          trigger={
            <Button
              variant="ghost"
              size="icon"
              className="text-destructive"
              aria-label="Delete comment"
              title="Delete comment"
              disabled={remove.isPending}
            >
              <Trash2 className="h-5 w-5" aria-hidden="true" />
            </Button>
          }
        />
      )}
      {!comment.isMine && <ReportMenu targetType="comment" targetId={comment._id} />}
    </Card>
  );
};
