import { Link } from "react-router-dom";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { EmptyState, LoadError, Spinner } from "@/components/ui/states";
import { useAllPosts } from "./queries";

export default function FeaturedPage() {
  const { data, isError, refetch } = useAllPosts();

  // The ten longest write-ups.
  const featured = [...(data ?? [])]
    .sort((a, b) => (b.descriptionDetail?.length ?? 0) - (a.descriptionDetail?.length ?? 0))
    .slice(0, 10);

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="page-title">Featured Posts</h1>
      {!data && !isError && <Spinner />}
      {!data && isError && <LoadError title="Posts could not be loaded." onRetry={() => refetch()} />}
      {data && featured.length === 0 && <EmptyState title="No posts yet" />}
      <ol className="space-y-3">
        {featured.map((post, index) => (
          <li key={post._id}>
            <Link to={`/allposts/${post._id}`} className="block rounded-xl">
              <Card className="flex items-center gap-3 p-3 hover:shadow-md sm:gap-4 sm:p-4">
                <span className="w-6 shrink-0 text-center font-bold text-muted-foreground">{index + 1}</span>
                <Avatar src={post.userPhotoURL} name={post.name} />
                <span className="min-w-0">
                  <span className="line-clamp-2 break-words font-semibold">{post.title}</span>
                  <span className="block truncate text-sm text-muted-foreground">{post.name}</span>
                </span>
              </Card>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
