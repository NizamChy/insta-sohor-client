import type { PostPage } from "./types";

// A post added meanwhile shifts the pages, so repeats are skipped.
export const mergePages = (pages: PostPage[]) => {
  const byId = new Map(pages.flatMap((page) => page.posts).map((post) => [post._id, post]));
  return [...byId.values()];
};
