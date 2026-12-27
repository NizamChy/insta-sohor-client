import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { PostForm } from "./PostForm";
import { useCreatePost } from "./queries";
import type { PostValues } from "./schema";

export default function NewPostPage() {
  const navigate = useNavigate();
  const create = useCreatePost();

  // Author, photo and time are filled in by the server from the login.
  const submit = async (values: PostValues) => {
    try {
      const { insertedId } = await create.mutateAsync(values);
      toast.success("Your post was shared.");
      navigate(`/allposts/${insertedId}`);
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="page-title">Create a post</h1>
      <PostForm submitLabel="Post" onSubmit={submit} />
    </div>
  );
}
