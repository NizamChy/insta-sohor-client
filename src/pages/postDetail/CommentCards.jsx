/* eslint-disable react/prop-types */
import { useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../../providers/AuthProvider";
import { api } from "../../api";
import Avatar from "../../components/ui/Avatar";
import { TrashIcon } from "../../components/ui/Icons";
import { formatDate } from "../../utils/formatDate";

const CommentCards = ({ comment, onDeleted }) => {
  const { user } = useContext(AuthContext);
  const { _id, name, isMine, photo, comment: text, timestamp } = comment;

  const handleDeleteComment = async () => {
    const result = await Swal.fire({
      title: "Delete this comment?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete it",
    });
    if (!result.isConfirmed) return;
    // Remove it from the screen only once the server has deleted it.
    try {
      await api(`/comment/${_id}`, { method: "DELETE" });
      onDeleted(_id);
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  return (
    <article className="card-surface flex gap-3 p-3">
      <Avatar src={photo} name={name} />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold">{name}</p>
        <p className="text-xs text-gray-500">{formatDate(timestamp)}</p>
        <p className="mt-2 whitespace-pre-line break-words text-gray-700">{text}</p>
      </div>
      {user && isMine && (
        <button type="button" onClick={handleDeleteComment} aria-label="Delete comment" title="Delete comment" className="btn btn-square btn-sm btn-ghost text-rose-600">
          <TrashIcon />
        </button>
      )}
    </article>
  );
};

export default CommentCards;
