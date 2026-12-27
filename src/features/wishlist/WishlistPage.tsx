import { Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState, LoadError, Spinner } from "@/components/ui/states";
import { PostCard, PostGrid } from "@/features/posts/PostCard";
import { useRemoveFromWishlist, useWishlist } from "./queries";

export default function WishlistPage() {
  const { data, isError, refetch } = useWishlist();
  const remove = useRemoveFromWishlist();

  const removeItem = (id: string) =>
    remove.mutate(id, {
      onSuccess: () => toast.success("Post removed from your wishlist."),
      onError: (error) => toast.error(error.message),
    });

  return (
    <div>
      <h1 className="page-title">Wishlist{data && data.length > 0 && ` (${data.length})`}</h1>

      {!data && !isError && <Spinner label="Loading your wishlist" />}
      {!data && isError && <LoadError title="Your wishlist could not be loaded." onRetry={() => refetch()} />}
      {data?.length === 0 && (
        <EmptyState title="Nothing saved yet">
          <Button asChild size="sm">
            <Link to="/allblogs">Browse posts</Link>
          </Button>
        </EmptyState>
      )}

      <PostGrid>
        {data?.map((item) => (
          <PostCard
            key={item._id}
            post={item}
            postId={item.postId}
            action={
              <ConfirmDialog
                title="Remove from wishlist?"
                description="The post itself stays; only your saved copy is removed."
                confirmLabel="Yes, remove it"
                onConfirm={() => removeItem(item._id)}
                trigger={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive"
                    aria-label="Remove from wishlist"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="h-6 w-6" aria-hidden="true" />
                  </Button>
                }
              />
            }
          />
        ))}
      </PostGrid>
    </div>
  );
}
