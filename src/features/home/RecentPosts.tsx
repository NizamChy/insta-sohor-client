import { EmptyState, LoadError, Spinner } from "@/components/ui/states";
import { PostCard, PostGrid } from "@/features/posts/PostCard";
import { useRecentPosts } from "@/features/posts/queries";
import { SaveButton } from "@/features/wishlist/SaveButton";

// The rest of the home page still shows when the posts cannot be loaded.
export const RecentPosts = () => {
  const { data, isError, refetch } = useRecentPosts();

  return (
    <section>
      <h2 className="section-title">Recent Posts</h2>
      {!data && !isError && <Spinner label="Loading recent posts" />}
      {!data && isError && <LoadError title="Recent posts could not be loaded." onRetry={() => refetch()} />}
      {data?.posts.length === 0 && <EmptyState title="No posts yet" />}
      {/* The server sends them newest first. */}
      <PostGrid>
        {data?.posts.map((post) => (
          <PostCard key={post._id} post={post} action={<SaveButton postId={post._id} />} />
        ))}
      </PostGrid>
    </section>
  );
};
