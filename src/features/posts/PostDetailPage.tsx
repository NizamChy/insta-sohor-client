import { Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { AuthorName } from "@/components/ui/author-name";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Comments } from "@/features/comments/Comments";
import { formatDate } from "@/lib/formatDate";
import { PostGuard } from "./PostGuard";
import { useDeletePost } from "./queries";
import type { Post } from "./types";

const PostDetail = ({ post }: { post: Post }) => {
  const navigate = useNavigate();
  const remove = useDeletePost(post._id);

  const deletePost = () =>
    remove.mutate(undefined, {
      onSuccess: () => {
        toast.success("Post deleted.");
        navigate("/");
      },
      onError: (error) => toast.error(error.message),
    });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <article>
        <Card className="overflow-hidden">
          {post.image && (
            <img src={post.image} alt={post.title} className="max-h-[28rem] w-full bg-muted object-contain" />
          )}
          <div className="space-y-4 p-4 md:p-6">
            <div className="flex items-center gap-3">
              <Avatar src={post.userPhotoURL} name={post.name} />
              <div className="min-w-0">
                <AuthorName name={post.name} username={post.authorUsername} />
                <p className="text-sm text-muted-foreground">{formatDate(post.timestamp)}</p>
              </div>
            </div>
            <h1 className="break-words text-2xl font-bold">{post.title}</h1>
            <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800">
              {post.category}
            </span>
            <p className="break-words font-medium text-muted-foreground">{post.descriptionSummary}</p>
            <p className="whitespace-pre-line break-words leading-7">{post.descriptionDetail}</p>

            {post.isMine && (
              <div className="flex justify-end gap-3">
                <Button asChild variant="outline" size="sm">
                  <Link to={`/updateblog/${post._id}`}>Edit post</Link>
                </Button>
                <ConfirmDialog
                  title="Delete this post?"
                  confirmLabel="Yes, delete it"
                  onConfirm={deletePost}
                  trigger={
                    <Button variant="destructiveOutline" size="sm" disabled={remove.isPending}>
                      <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete post
                    </Button>
                  }
                />
              </div>
            )}
          </div>
        </Card>
      </article>

      {/* The server does not let authors comment on their own post. */}
      <Comments postId={post._id} canComment={!post.isMine} />
    </div>
  );
};

export default function PostDetailPage() {
  // Keyed, so a half-written comment does not follow to another post.
  return <PostGuard>{(post) => <PostDetail key={post._id} post={post} />}</PostGuard>;
}
