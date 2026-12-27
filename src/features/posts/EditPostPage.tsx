import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { EmptyState } from "@/components/ui/states";
import { PostForm } from "./PostForm";
import { PostGuard } from "./PostGuard";
import { useUpdatePost } from "./queries";
import type { PostValues } from "./schema";
import type { Post } from "./types";

const EditPost = ({ post }: { post: Post }) => {
  const navigate = useNavigate();
  const update = useUpdatePost(post._id);

  if (!post.isMine) return <EmptyState title="Only the author can edit this post." />;

  const submit = async (values: PostValues) => {
    try {
      await update.mutateAsync(values);
      toast.success("Your post was updated.");
      navigate(`/allposts/${post._id}`);
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  const { title, image, category, descriptionSummary, descriptionDetail } = post;

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="page-title">Edit post</h1>
      <PostForm
        initial={{ title, image, category, descriptionSummary, descriptionDetail }}
        submitLabel="Update"
        onSubmit={submit}
      />
    </div>
  );
};

export default function EditPostPage() {
  return <PostGuard>{(post) => <EditPost key={post._id} post={post} />}</PostGuard>;
}
