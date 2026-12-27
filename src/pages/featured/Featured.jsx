import { Link, useLoaderData } from "react-router-dom";
import Avatar from "../../components/ui/Avatar";
import { EmptyState } from "../../components/ui/States";

const Featured = () => {
  const posts = useLoaderData();

  // The ten longest write-ups.
  const featured = [...posts]
    .sort((a, b) => (b.descriptionDetail?.length ?? 0) - (a.descriptionDetail?.length ?? 0))
    .slice(0, 10);

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="page-title">Featured Posts</h1>
      {featured.length === 0 && <EmptyState title="No posts yet" />}
      <ol className="space-y-3">
        {featured.map((post, index) => (
          <li key={post._id}>
            <Link to={`/allposts/${post._id}`} className="card-surface flex items-center gap-3 p-3 hover:shadow-md sm:gap-4 sm:p-4">
              <span className="w-6 shrink-0 text-center font-bold text-gray-400">{index + 1}</span>
              <Avatar src={post.userPhotoURL} name={post.name} />
              <span className="min-w-0">
                <span className="line-clamp-2 break-words font-semibold">{post.title}</span>
                <span className="block truncate text-sm text-gray-500">{post.name}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Featured;
