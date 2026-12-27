import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";
import { EmptyState, LoadError, Spinner } from "@/components/ui/states";
import { mergePages } from "@/features/posts/mergePages";
import { PostCard, PostList } from "@/features/posts/PostCard";
import { usePostList } from "@/features/posts/queries";
import { SaveButton } from "@/features/wishlist/SaveButton";
import { useDebounced } from "@/lib/useDebounced";
import { NewPost } from "./NewPost";

export default function HomePage() {
  const [search, setSearch] = useState("");
  // Wait until typing pauses.
  const query = useDebounced(search.trim(), 300);
  const { data, isPending, isError, error, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } =
    usePostList(query);
  const posts = data ? mergePages(data.pages) : [];

  return (
    <PostList>
      <h1 className="sr-only">Feed</h1>
      <NewPost />
      <Input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        aria-label="Search posts"
        placeholder="Search posts"
      />

      {posts.map((post) => (
        <PostCard key={post._id} post={post} action={<SaveButton postId={post._id} />} />
      ))}

      {isPending && !isError && <Spinner label="Loading posts" />}
      {data && posts.length === 0 && <EmptyState title="No posts found" />}
      {isError && !data && <LoadError title={error.message} onRetry={() => refetch()} />}
      {isError && data && (
        <p role="alert" className="text-center text-destructive">
          {error.message}
        </p>
      )}
      {hasNextPage && (
        <Button
          variant="outline"
          className="self-center"
          disabled={isFetchingNextPage}
          onClick={() => fetchNextPage()}
        >
          {isFetchingNextPage ? "Loading..." : "Load more"}
        </Button>
      )}
    </PostList>
  );
}
