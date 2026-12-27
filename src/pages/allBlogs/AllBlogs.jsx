// AllBlog.jsx file

import { useLoaderData } from "react-router-dom";
import Postcard from "./Postcard";
import PostGrid from "../../components/post/PostGrid";
import { EmptyState, Spinner } from "../../components/ui/States";
import { CATEGORIES } from "../../constants/categories";
import { useEffect, useRef, useState } from "react";
import { api, postsPath, PAGE_SIZE } from "../../api";

const AllBlogs = () => {
  const firstPage = useLoaderData();
  const [result, setResult] = useState(firstPage);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTitle, setSearchTitle] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  // Only the answer to the latest request is shown.
  const latest = useRef(0);

  const fetchPage = (page) => {
    const id = ++latest.current;
    setBusy(true);
    setError("");
    api(postsPath({ page, category: selectedCategory, search: searchTitle }))
      .then((next) => {
        if (id !== latest.current) return;
        setResult((current) =>
          page === 1
            ? next
            : {
                total: next.total,
                // A post added meanwhile shifts the pages, so skip repeats.
                posts: [
                  ...current.posts,
                  ...next.posts.filter((post) => !current.posts.some((shown) => shown._id === post._id)),
                ],
              }
        );
      })
      .catch((failure) => {
        if (id === latest.current) setError(failure.message);
      })
      .finally(() => {
        if (id === latest.current) setBusy(false);
      });
  };

  useEffect(() => {
    if (selectedCategory === "All" && !searchTitle.trim()) {
      latest.current++;
      setBusy(false);
      setError("");
      setResult(firstPage);
      return;
    }
    // Wait until typing pauses.
    const timer = setTimeout(() => fetchPage(1), 300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, searchTitle, firstPage]);

  const { posts, total } = result;

  return (
    <div>
      <h1 className="page-title">All Posts ({total})</h1>

      <section className="mb-6 flex flex-col justify-center gap-3 sm:flex-row">
        <select
          aria-label="Category"
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
          className="select select-bordered w-full sm:w-64"
        >
          <option value="All">All categories</option>
          {CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
        {/* The list filters while typing, so no search button is needed. */}
        <input
          type="search"
          value={searchTitle}
          onChange={(event) => setSearchTitle(event.target.value)}
          aria-label="Search by title"
          placeholder="Search by title"
          className="input input-bordered w-full sm:w-80"
        />
      </section>

      <PostGrid>
        {posts.map((post) => (
          <Postcard key={post._id} post={post}></Postcard>
        ))}
      </PostGrid>

      {busy && posts.length === 0 && <Spinner />}
      {!busy && !error && posts.length === 0 && (
        <EmptyState title="No posts found">Try another word or category.</EmptyState>
      )}
      {error && <p role="alert" className="my-4 text-center text-red-600">{error}</p>}
      {posts.length < total && (
        <div className="mt-8 text-center">
          <button
            type="button"
            className="btn btn-outline"
            disabled={busy}
            onClick={() => fetchPage(Math.floor(posts.length / PAGE_SIZE) + 1)}
          >
            {busy ? "Loading..." : "Load more"}
          </button>
        </div>
      )}
    </div>
  );
};

export default AllBlogs;
