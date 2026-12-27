import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";
import { EmptyState, LoadError, Spinner } from "@/components/ui/states";
import { useAuth } from "@/features/auth/useAuth";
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
  // The tab lives in the address, so going back to the feed keeps it.
  const [params, setParams] = useSearchParams();
  const feed = params.get("tab") === "following" ? "following" : "all";
  const { user } = useAuth();
  const locked = feed === "following" && !user;
  const { data, isPending, isError, error, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } =
    usePostList(query, feed, !locked);
  const posts = data ? mergePages(data.pages) : [];

  return (
    <PostList>
      <h1 className="sr-only">Feed</h1>
      <NewPost />
      <div className="grid grid-cols-2 gap-2">
        {(["all", "following"] as const).map((tab) => (
          <Button
            key={tab}
            size="sm"
            variant={feed === tab ? "default" : "outline"}
            aria-pressed={feed === tab}
            onClick={() => setParams(tab === "all" ? {} : { tab }, { replace: true })}
          >
            {tab === "all" ? "All posts" : "Following"}
          </Button>
        ))}
      </div>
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

      {locked && (
        <EmptyState title="Log in to see posts from people you follow">
          <Button asChild size="sm">
            <Link to="/login" state="/?tab=following">
              Log in
            </Link>
          </Button>
        </EmptyState>
      )}
      {!locked && isPending && !isError && <Spinner label="Loading posts" />}
      {data && posts.length === 0 && (
        <EmptyState
          title={
            feed === "following" && !query
              ? "Nothing here yet. Open someone's name on a post and follow them."
              : "No posts found"
          }
        />
      )}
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
