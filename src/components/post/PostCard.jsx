/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import Avatar from "../ui/Avatar";
import { formatDate } from "../../utils/formatDate";

// One card for the home page, the post list and the wishlist.
const PostCard = ({ post, postId = post._id, action }) => {
  const { name, title, image, category, descriptionSummary, userPhotoURL, timestamp } = post;
  const href = `/allposts/${postId}`;

  return (
    <article className="card-surface flex h-full flex-col overflow-hidden">
      {image && (
        <Link to={href} className="block bg-gray-100" tabIndex={-1} aria-hidden="true">
          <img loading="lazy" src={image} alt="" className="aspect-[16/10] w-full object-cover" />
        </Link>
      )}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center gap-2">
          <Avatar src={userPhotoURL} name={name} className="h-9 w-9" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{name}</p>
            <p className="text-xs text-gray-500">{formatDate(timestamp)}</p>
          </div>
        </div>
        <h3 className="line-clamp-2 break-words text-lg font-semibold leading-snug">
          <Link to={href} className="hover:underline">{title}</Link>
        </h3>
        <p className="line-clamp-2 break-words text-gray-600">{descriptionSummary}</p>
        <span className="self-start rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800">
          {category}
        </span>
        <div className="mt-auto flex items-center justify-between gap-3 pt-1">
          <Link to={href} className="btn btn-sm btn-brand">Details</Link>
          {action}
        </div>
      </div>
    </article>
  );
};

export default PostCard;
