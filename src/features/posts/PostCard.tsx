import { MessageCircle, Pencil, Trash2 } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { AuthorName } from "@/components/ui/author-name";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { ReportMenu } from "@/features/reports/ReportMenu";
import { formatDate } from "@/lib/formatDate";
import { LikeButton } from "./LikeButton";
import { useDeletePost } from "./queries";
import type { Post } from "./types";

const DeleteButton = ({ postId }: { postId: string }) => {
  const remove = useDeletePost(postId);

  const deletePost = () =>
    remove.mutate(undefined, {
      onSuccess: () => toast.success("Post deleted."),
      onError: (error) => toast.error(error.message),
    });

  return (
    <ConfirmDialog
      title="Delete this post?"
      confirmLabel="Yes, delete it"
      onConfirm={deletePost}
      trigger={
        <Button
          variant="ghost"
          size="icon"
          aria-label="Delete post"
          title="Delete post"
          disabled={remove.isPending}
        >
          <Trash2 className="h-4 w-4 text-destructive" aria-hidden="true" />
        </Button>
      }
    />
  );
};

// One card for the feed, profiles, the wishlist and the post's own page.
export const PostCard = ({
  post,
  postId = post._id,
  action,
  full = false,
}: {
  post: Post;
  postId?: string;
  action?: ReactNode;
  full?: boolean;
}) => {
  const href = `/allposts/${postId}`;
  const long = post.text.length > 280 || post.text.split("\n").length > 6;

  return (
    <article>
      <Card className="overflow-hidden">
        <div className="flex items-center gap-3 p-4 pb-0">
          <Avatar src={post.userPhotoURL} name={post.name} />
          <div className="min-w-0 flex-1">
            <AuthorName name={post.name} username={post.authorUsername} />
            <Link to={href} className="text-xs text-muted-foreground hover:underline">
              {formatDate(post.timestamp)}
            </Link>
          </div>
          {post.isMine && !full && (
            <div className="flex">
              <Button asChild variant="ghost" size="icon">
                <Link to={`/updateblog/${postId}`} aria-label="Edit post" title="Edit post">
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <DeleteButton postId={postId} />
            </div>
          )}
          {!post.isMine && <ReportMenu targetType="post" targetId={postId} />}
        </div>

        {post.text && (
          <div className="px-4 pt-3">
            <p className={`whitespace-pre-line break-words leading-7 ${long && !full ? "line-clamp-6" : ""}`}>
              {post.text}
            </p>
            {long && !full && (
              <Link to={href} className="text-sm font-semibold text-muted-foreground hover:underline">
                See more
              </Link>
            )}
          </div>
        )}
        {post.image && (
          <img
            loading="lazy"
            src={post.image}
            alt=""
            className="mt-3 max-h-[32rem] w-full bg-muted object-contain"
          />
        )}

        <div className="mt-3 flex items-center justify-between gap-3 border-t px-3 py-1">
          {post.likeCount !== undefined && (
            <LikeButton postId={postId} liked={Boolean(post.likedByMe)} count={post.likeCount} />
          )}
          {!full && (
            <Button asChild variant="ghost" size="sm">
              <Link to={href}>
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> Comments
                {Boolean(post.commentCount) && ` (${post.commentCount})`}
              </Link>
            </Button>
          )}
          {action ?? <span />}
        </div>
      </Card>
    </article>
  );
};

export const PostList = ({ children }: { children: ReactNode }) => (
  <div className="mx-auto flex w-full max-w-xl flex-col gap-4">{children}</div>
);
