import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { api } from "../../api";
import PostForm from "../../components/post/PostForm";

const AddBlog = () => {
  const navigate = useNavigate();

  // Author, photo and time are filled in by the server from the login.
  const handleAddPost = async (post) => {
    try {
      const { insertedId } = await api("/allposts", { method: "POST", body: post });
      toast.success("Your post was shared.");
      navigate(`/allposts/${insertedId}`);
    } catch (error) {
      await Swal.fire("Error", error.message, "error");
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="page-title">Create a post</h1>
      <PostForm submitLabel="Post" onSubmit={handleAddPost} />
    </div>
  );
};

export default AddBlog;
