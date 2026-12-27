import { useState, useEffect } from "react";

import Swal from "sweetalert2";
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
      <div>
        <h2 className="lg:text-2xl text-center font-semibold m-3">
          {status === "loading" && "Loading your wishlist..."}
          {status === "error" && "Your wishlist could not be loaded. Please try again."}
          {status === "ready" && `Wishlist : ${wishlistItems.length} posts`}
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3">
        {wishlistItems.map((wishlistItem) => (
          <WishlistItem
            key={wishlistItem._id}
            wishlistItem={wishlistItem}
            handleRemove={handleRemove}
          />
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
