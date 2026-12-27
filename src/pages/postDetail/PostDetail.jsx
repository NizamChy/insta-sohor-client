import { useEffect, useState } from "react";
import { Link, useLoaderData, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { api } from "../../api";
import Avatar from "../../components/ui/Avatar";
import { Spinner } from "../../components/ui/States";
import { TrashIcon } from "../../components/ui/Icons";
import { formatDate } from "../../utils/formatDate";
import CommentCards from "./CommentCards";

const PostDetail = () => {
  const post = useLoaderData();
  const { _id, name, title, image, category, descriptionSummary, descriptionDetail, userPhotoURL, isMine, timestamp } = post;
  const navigate = useNavigate();

  // null while the comments are on their way
  const [comments, setComments] = useState(null);
  const [commentInput, setCommentInput] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    let current = true;
    setComments(null);
    api(`/comment?postId=${_id}`)
      .then((found) => current && setComments(found))
      .catch(() => {
        if (!current) return;
        setComments([]);
        toast.error("Comments could not be loaded.");
      });
    return () => {
      current = false;
    };
  }, [_id]);

  const handleDeletePost = async () => {
    const result = await Swal.fire({
      title: "Delete this post?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete it",
    });
    if (!result.isConfirmed) return;
    try {
      await api(`/allposts/${_id}`, { method: "DELETE" });
      toast.success("Post deleted.");
      navigate("/");
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  const handleAddComment = async (event) => {
    event.preventDefault();
    if (!commentInput.trim()) {
      toast.error("Write a comment first.");
      return;
    }
    setSending(true);
    try {
      const data = await api("/comment", { method: "POST", body: { postId: _id, comment: commentInput } });
      setComments((prev) => [...(prev || []), data.comment]);
      setCommentInput("");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSending(false);
    }
  };

  const removeComment = (id) => setComments((prev) => prev.filter((c) => c._id !== id));
  const newestFirst = [...(comments || [])].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <article className="card-surface overflow-hidden">
        {image && <img src={image} alt={title} className="max-h-[28rem] w-full bg-gray-100 object-contain" />}
        <div className="space-y-4 p-4 md:p-6">
          <div className="flex items-center gap-3">
            <Avatar src={userPhotoURL} name={name} />
            <div className="min-w-0">
              <p className="truncate font-semibold">{name}</p>
              <p className="text-sm text-gray-500">{formatDate(timestamp)}</p>
            </div>
          </div>
          <h1 className="break-words text-2xl font-bold">{title}</h1>
          <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800">{category}</span>
          <p className="break-words font-medium text-gray-600">{descriptionSummary}</p>
          <p className="whitespace-pre-line break-words leading-7 text-gray-800">{descriptionDetail}</p>

          {isMine && (
            <div className="flex justify-end gap-3">
              <Link to={`/updateblog/${_id}`} className="btn btn-outline btn-sm">Edit post</Link>
              <button type="button" onClick={handleDeletePost} className="btn btn-outline btn-error btn-sm">
                <TrashIcon className="h-4 w-4" /> Delete post
              </button>
            </div>
          )}
        </div>
      </article>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Comments{comments && comments.length > 0 && ` (${comments.length})`}</h2>

        {/* The server does not let authors comment on their own post. */}
        {!isMine && (
          <form onSubmit={handleAddComment} className="space-y-2">
            <textarea
              className="textarea textarea-bordered w-full text-base"
              rows={3}
              maxLength={2000}
              aria-label="Your comment"
              placeholder="Add your comment..."
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
            />
            <div className="flex justify-end">
              <button type="submit" disabled={sending} className="btn btn-brand btn-sm">
                {sending ? "Adding..." : "Add comment"}
              </button>
            </div>
          </form>
        )}

        {comments === null && <Spinner label="Loading comments" />}
        {comments?.length === 0 && <p className="text-center text-gray-500">No comments yet.</p>}
        <ul className="space-y-3">
          {newestFirst.map((comment) => (
            <li key={comment._id}>
              <CommentCards comment={comment} onDeleted={removeComment} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default PostDetail;
