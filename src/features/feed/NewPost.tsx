import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/features/auth/useAuth";
import type { PostValues } from "@/features/posts/api";
import { PostComposer } from "@/features/posts/PostComposer";
import { useCreatePost } from "@/features/posts/queries";

export const NewPost = () => {
  const { user, loading } = useAuth();
  const create = useCreatePost();

  if (loading) return null;
  if (!user) {
    return (
      <Card className="flex flex-wrap items-center justify-center gap-3 p-4 text-center">
        <span>Log in to share a post.</span>
        <Button asChild size="sm">
          <Link to="/login">Log in</Link>
        </Button>
      </Card>
    );
  }

  // Author, photo and time are filled in by the server from the login.
  const submit = async (values: PostValues) => {
    await create.mutateAsync(values);
    toast.success("Your post was shared.");
  };

  // The server refuses posts until the email is verified.
  return <PostComposer submitLabel="Post" disabled={!user.emailVerified} onSubmit={submit} />;
};
