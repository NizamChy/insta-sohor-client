import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { EmptyState } from "@/components/ui/states";
import type { PostValues } from "./api";
import { PostComposer } from "./PostComposer";
import { PostGuard } from "./PostGuard";
import { useUpdatePost } from "./queries";
import type { Post } from "./types";

const EditPost = ({ post }: { post: Post }) => {
  const navigate = useNavigate();
  const update = useUpdatePost(post._id);

  if (!post.isMine) return <EmptyState title="Only the author can edit this post." />;

  const submit = async (values: PostValues) => {
    await update.mutateAsync(values);
    toast.success("Your post was updated.");
    navigate(`/allposts/${post._id}`);
  };

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="page-title">Edit post</h1>
      <PostComposer initial={{ text: post.text, image: post.image }} submitLabel="Update" onSubmit={submit} />
    </div>
  );
};

export default function EditPostPage() {
  return <PostGuard>{(post) => <EditPost key={post._id} post={post} />}</PostGuard>;
}
