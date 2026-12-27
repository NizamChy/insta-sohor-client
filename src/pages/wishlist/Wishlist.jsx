import { useState, useEffect } from "react";

import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import PostGrid from "../../components/post/PostGrid";
import { EmptyState, Spinner } from "../../components/ui/States";
import WishlistItem from "./WishlistItem";
import { api } from "../../api";

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    api("/wishlist")
      .then((data) => {
        setWishlistItems(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  const handleRemove = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, remove it!",
    }).then((result) => {
      if (result.isConfirmed) {
        api(`/wishlist/${_id}`, { method: "DELETE" })
          .then(() => {
            Swal.fire("Done!", "Post has been removed.", "success");
            setWishlistItems((items) => items.filter((item) => item._id !== _id));
          })
          .catch((error) => Swal.fire("Error", error.message, "error"));
      }
    });
  };

  return (
    <div>
      <h1 className="page-title">
        Wishlist{status === "ready" && wishlistItems.length > 0 && ` (${wishlistItems.length})`}
      </h1>

      {status === "loading" && <Spinner label="Loading your wishlist" />}
      {status === "error" && <EmptyState title="Your wishlist could not be loaded. Please try again." />}
      {status === "ready" && wishlistItems.length === 0 && (
        <EmptyState title="Nothing saved yet">
          <Link to="/allblogs" className="btn btn-brand btn-sm">Browse posts</Link>
        </EmptyState>
      )}

      <PostGrid>
        {wishlistItems.map((wishlistItem) => (
          <WishlistItem
            key={wishlistItem._id}
            wishlistItem={wishlistItem}
            handleRemove={handleRemove}
          />
        ))}
      </PostGrid>
    </div>
  );
};

export default Wishlist;
