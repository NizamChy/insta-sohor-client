import { useLoaderData, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { api } from "../../api";
import PostForm from "../../components/post/PostForm";
import { EmptyState } from "../../components/ui/States";

const UpdateBlog = () => {
  const post = useLoaderData();
  const navigate = useNavigate();

  const handleUpdatePost = async (values) => {
    try {
      await api(`/allposts/${post._id}`, { method: "PUT", body: values });
      toast.success("Your post was updated.");
      navigate(`/allposts/${post._id}`);
    } catch (error) {
      await Swal.fire("Error", error.message, "error");
    }
  };

  if (!post.isMine) return <EmptyState title="Only the author can edit this post." />;

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="page-title">Edit post</h1>
      <PostForm initial={post} submitLabel="Update" onSubmit={handleUpdatePost} />
    </div>
  );
};

export default UpdateBlog;
