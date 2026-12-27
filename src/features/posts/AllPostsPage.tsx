import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/field";
import { EmptyState, LoadError, Spinner } from "@/components/ui/states";
import { SaveButton } from "@/features/wishlist/SaveButton";
import { useDebounced } from "@/lib/useDebounced";
import { CATEGORIES } from "./categories";
import { mergePages } from "./mergePages";
import { PostCard, PostGrid } from "./PostCard";
import { usePostList } from "./queries";

export default function AllPostsPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  // Wait until typing pauses.
  const query = useDebounced(search.trim(), 300);
  const { data, isPending, isError, error, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } =
    usePostList(category, query);

  const posts = data ? mergePages(data.pages) : [];
  const total = data?.pages.at(-1)?.total;

  return (
    <div>
      <h1 className="page-title">All Posts{total !== undefined && ` (${total})`}</h1>

      <section className="mb-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Select
          aria-label="Category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="sm:w-64"
        >
          <option value="All">All categories</option>
          {CATEGORIES.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </Select>
        {/* The list filters while typing, so no search button is needed. */}
        <Input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Search by title"
          placeholder="Search by title"
          className="sm:w-80"
        />
      </section>

      <PostGrid>
        {posts.map((post) => (
          <PostCard key={post._id} post={post} action={<SaveButton postId={post._id} />} />
        ))}
      </PostGrid>

      {isPending && !isError && <Spinner />}
      {data && posts.length === 0 && (
        <EmptyState title="No posts found">Try another word or category.</EmptyState>
      )}
      {isError && !data && <LoadError title={error.message} onRetry={() => refetch()} />}
      {isError && data && (
        <p role="alert" className="my-4 text-center text-destructive">
          {error.message}
        </p>
      )}
      {hasNextPage && (
        <div className="mt-8 text-center">
          <Button variant="outline" disabled={isFetchingNextPage} onClick={() => fetchNextPage()}>
            {isFetchingNextPage ? "Loading..." : "Load more"}
          </Button>
        </div>
      )}
    </div>
  );
}
