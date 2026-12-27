import { EmptyState, LoadError, Spinner } from "@/components/ui/states";
import { CommentItem } from "./CommentItem";
import { useComments } from "./queries";

export default function AllCommentsPage() {
  const { data, isError, refetch } = useComments();

  return (
    <div>
      <h1 className="page-title">All Comments{data && ` (${data.length})`}</h1>
      {!data && !isError && <Spinner label="Loading comments" />}
      {!data && isError && <LoadError title="Comments could not be loaded." onRetry={() => refetch()} />}
      {data?.length === 0 && <EmptyState title="No comments yet" />}
      <div className="grid gap-4 lg:grid-cols-2">
        {data?.map((comment) => (
          <CommentItem key={comment._id} comment={comment} />
        ))}
      </div>
    </div>
  );
}
