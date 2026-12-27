import { Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Comments } from "@/features/comments/Comments";
import { SaveButton } from "@/features/wishlist/SaveButton";
import { PostCard } from "./PostCard";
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
    <div className="mx-auto max-w-xl space-y-4">
      <PostCard post={post} full action={<SaveButton postId={post._id} />} />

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

      {/* The server does not let authors comment on their own post. */}
      <Comments postId={post._id} canComment={!post.isMine} />
    </div>
  );
};

export default function PostDetailPage() {
  // Keyed, so a half-written comment does not follow to another post.
  return <PostGuard>{(post) => <PostDetail key={post._id} post={post} />}</PostGuard>;
}
