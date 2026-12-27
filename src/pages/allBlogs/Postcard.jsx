/* eslint-disable react/prop-types */
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { api } from "../../api";
import { AuthContext } from "../../providers/AuthProvider";
import PostCard from "../../components/post/PostCard";
import { HeartIcon } from "../../components/ui/Icons";

const Postcard = ({ post }) => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  const handleAddToWishlist = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    setSaving(true);
    try {
      const data = await api("/wishlist", { method: "POST", body: { postId: post._id } });
      Swal.fire(
        data.alreadyAdded
          ? { title: "Already saved", text: "This post is already in your wishlist.", icon: "info" }
          : { title: "Success!", text: "Post added to Wishlist successfully!", icon: "success" }
      );
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <PostCard
      post={post}
      action={
        <button
          type="button"
          onClick={handleAddToWishlist}
          disabled={saving}
          aria-label="Add to wishlist"
          title="Add to wishlist"
          className="btn btn-square btn-sm btn-ghost text-pink-600"
        >
          <HeartIcon className="h-6 w-6" />
        </button>
      }
    />
  );
};

export default Postcard;
