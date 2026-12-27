import { expect, test } from "vitest";
import { mergePages } from "./mergePages";
import type { Post } from "./types";

const post = (_id: string) => ({ _id }) as Post;

test("a post repeated on the next page is shown once, in order", () => {
  const pages = [
    { posts: [post("a"), post("b")], total: 3 },
    { posts: [post("b"), post("c")], total: 3 },
  ];
  expect(mergePages(pages).map((p) => p._id)).toEqual(["a", "b", "c"]);
});
