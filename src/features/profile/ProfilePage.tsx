import { Link } from "react-router-dom";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/features/auth/useAuth";

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-md">
      <h1 className="page-title">My Profile</h1>
      <Card className="flex flex-col items-center gap-2 p-8 text-center">
        <Avatar src={user?.photoURL} name={user?.displayName} className="h-24 w-24" />
        <h2 className="break-words text-2xl font-bold">{user?.displayName || "No name yet"}</h2>
        <p className="break-all text-muted-foreground">{user?.email}</p>
        <div className="mt-4 flex gap-3">
          <Button asChild size="sm">
            <Link to="/addblog">New post</Link>
          </Button>
          <Button asChild size="sm" variant="outline">
            <Link to="/wishlist">Wishlist</Link>
          </Button>
        </div>
      </Card>
    </div>
  );
}
