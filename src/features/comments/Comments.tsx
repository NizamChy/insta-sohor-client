import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/field";
import { LoadError, Spinner } from "@/components/ui/states";
import { CommentItem } from "./CommentItem";
import { useAddComment, useComments } from "./queries";

export const Comments = ({ postId, canComment }: { postId: string; canComment: boolean }) => {
  const { data, isError, refetch } = useComments(postId);
  const add = useAddComment(postId);
  const [text, setText] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!text.trim()) {
      toast.error("Write a comment first.");
      return;
    }
    add.mutate(text.trim(), {
      onSuccess: () => setText(""),
      onError: (error) => toast.error(error.message),
    });
  };

  const newestFirst = [...(data ?? [])].sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">
        Comments{newestFirst.length > 0 && ` (${newestFirst.length})`}
      </h2>

      {canComment && (
        <form onSubmit={submit} className="space-y-2">
          <Textarea
            rows={3}
            maxLength={2000}
            aria-label="Your comment"
            placeholder="Add your comment..."
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <div className="flex justify-end">
            <Button type="submit" size="sm" disabled={add.isPending}>
              {add.isPending ? "Adding..." : "Add comment"}
            </Button>
          </div>
        </form>
      )}

      {!data && !isError && <Spinner label="Loading comments" />}
      {!data && isError && <LoadError title="Comments could not be loaded." onRetry={() => refetch()} />}
      {data?.length === 0 && <p className="text-center text-muted-foreground">No comments yet.</p>}
      <ul className="space-y-3">
        {newestFirst.map((comment) => (
          <li key={comment._id}>
            <CommentItem comment={comment} />
          </li>
        ))}
      </ul>
    </section>
  );
};
