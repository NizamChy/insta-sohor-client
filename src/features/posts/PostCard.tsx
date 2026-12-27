import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { AuthorName } from "@/components/ui/author-name";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/formatDate";
import type { Post } from "./types";

// One card for the home page, the post list and the wishlist.
export const PostCard = ({
  post,
  postId = post._id,
  action,
}: {
  post: Post;
  postId?: string;
  action?: ReactNode;
}) => {
  const href = `/allposts/${postId}`;

  return (
    <article className="h-full">
      <Card className="flex h-full flex-col overflow-hidden">
        {post.image && (
          <Link to={href} className="block bg-muted" tabIndex={-1} aria-hidden="true">
            <img loading="lazy" src={post.image} alt="" className="aspect-[16/10] w-full object-cover" />
          </Link>
        )}
        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="flex items-center gap-2">
            <Avatar src={post.userPhotoURL} name={post.name} className="h-9 w-9" />
            <div className="min-w-0 text-sm">
              <AuthorName name={post.name} username={post.authorUsername} />
              <p className="text-xs text-muted-foreground">{formatDate(post.timestamp)}</p>
            </div>
          </div>
          <h3 className="line-clamp-2 break-words text-lg font-semibold leading-snug">
            <Link to={href} className="hover:underline">
              {post.title}
            </Link>
          </h3>
          <p className="line-clamp-2 break-words text-muted-foreground">{post.descriptionSummary}</p>
          <span className="self-start rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800">
            {post.category}
          </span>
          <div className="mt-auto flex items-center justify-between gap-3 pt-1">
            <Button asChild size="sm">
              <Link to={href}>Details</Link>
            </Button>
            {action}
          </div>
        </div>
      </Card>
    </article>
  );
};

export const PostGrid = ({ children }: { children: ReactNode }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
);
