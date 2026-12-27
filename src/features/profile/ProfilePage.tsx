import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LoadError, Spinner } from "@/components/ui/states";
import { useAuth } from "@/features/auth/useAuth";
import { AvatarPicker } from "./AvatarPicker";
import { ProfileForm } from "./ProfileForm";
import { useMe } from "./queries";
import { UserPosts } from "./UserPosts";

export default function ProfilePage() {
  const { user } = useAuth();
  const { data: me, isError, error, refetch } = useMe();

  if (!me) return isError ? <LoadError title={error.message} onRetry={() => refetch()} /> : <Spinner />;

  // The server refuses profile changes until the email is verified.
  const locked = !user?.emailVerified;

  return (
    <div className="space-y-8">
      <div className="mx-auto max-w-md">
        <h1 className="page-title">{me.username ? "My Profile" : "Choose your username"}</h1>
        <Card className="space-y-6 p-6 text-center">
          <AvatarPicker photo={me.photo} name={me.name} disabled={locked} />
          <p className="break-all text-sm text-muted-foreground">{user?.email}</p>
          <ProfileForm profile={me} disabled={locked} />
          <div className="flex flex-wrap justify-center gap-3">
            {me.username && (
              <Button asChild size="sm" variant="outline">
                <Link to={`/u/${me.username}`}>View public page</Link>
              </Button>
            )}
            <Button asChild size="sm" variant="outline">
              <Link to="/wishlist">Wishlist</Link>
            </Button>
          </div>
        </Card>
      </div>
      {me.username && <UserPosts username={me.username} />}
    </div>
  );
}
