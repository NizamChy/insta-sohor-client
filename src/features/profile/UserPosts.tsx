import { Button } from "@/components/ui/button";
import { EmptyState, LoadError, Spinner } from "@/components/ui/states";
import { mergePages } from "@/features/posts/mergePages";
import { PostCard, PostGrid } from "@/features/posts/PostCard";
import { SaveButton } from "@/features/wishlist/SaveButton";
import { useUserPosts } from "./queries";

export const UserPosts = ({ username }: { username: string }) => {
  const { data, isPending, isError, error, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } =
    useUserPosts(username);
  const posts = data ? mergePages(data.pages) : [];

  return (
    <section>
      <h2 className="mb-4 text-center text-xl font-bold">Posts{data && ` (${data.pages.at(-1)?.total})`}</h2>
      <PostGrid>
        {posts.map((post) => (
          <PostCard key={post._id} post={post} action={<SaveButton postId={post._id} />} />
        ))}
      </PostGrid>
      {isPending && !isError && <Spinner />}
      {data && posts.length === 0 && <EmptyState title="No posts yet" />}
      {isError && !data && <LoadError title={error.message} onRetry={() => refetch()} />}
      {hasNextPage && (
        <div className="mt-8 text-center">
          <Button variant="outline" disabled={isFetchingNextPage} onClick={() => fetchNextPage()}>
            {isFetchingNextPage ? "Loading..." : "Load more"}
          </Button>
        </div>
      )}
    </section>
  );
};
