import type { ReactNode } from "react";
import { useParams } from "react-router-dom";
import { LoadError, Spinner } from "@/components/ui/states";
import { NotFound } from "@/components/layout/NotFound";
import { ApiError } from "@/lib/api";
import { usePost } from "./queries";
import type { Post } from "./types";

// Loading, missing and failed states shared by the pages about one post.
export const PostGuard = ({ children }: { children: (post: Post) => ReactNode }) => {
  const { id = "" } = useParams();
  const { data, error, refetch } = usePost(id);

  if (data) return children(data);
  if (!error) return <Spinner label="Loading the post" />;
  if (error instanceof ApiError && (error.status === 404 || error.status === 400)) return <NotFound />;
  return <LoadError title="We could not load this post." onRetry={() => refetch()} />;
};
