import { useState } from "react";
import { useLoaderData } from "react-router-dom";
import CommentCards from "./CommentCards";
import { EmptyState } from "../../components/ui/States";

const Comment = () => {
  const [comments, setComments] = useState(useLoaderData());
  const removeComment = (id) => setComments((prev) => prev.filter((c) => c._id !== id));

  return (
    <div>
      <h1 className="page-title">All Comments ({comments.length})</h1>
      {comments.length === 0 && <EmptyState title="No comments yet" />}
      <div className="grid gap-4 lg:grid-cols-2">
        {comments.map((comment) => (
          <CommentCards key={comment._id} comment={comment} onDeleted={removeComment} />
        ))}
      </div>
    </div>
  );
};

export default Comment;
