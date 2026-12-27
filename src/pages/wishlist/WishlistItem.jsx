/* eslint-disable react/prop-types */
import PostCard from "../../components/post/PostCard";
import { TrashIcon } from "../../components/ui/Icons";

const WishlistItem = ({ wishlistItem, handleRemove }) => (
  <PostCard
    post={wishlistItem}
    postId={wishlistItem.postId}
    action={
      <button
        type="button"
        onClick={() => handleRemove(wishlistItem._id)}
        aria-label="Remove from wishlist"
        title="Remove from wishlist"
        className="btn btn-square btn-sm btn-ghost text-rose-600"
      >
        <TrashIcon className="h-6 w-6" />
      </button>
    }
  />
);

export default WishlistItem;
