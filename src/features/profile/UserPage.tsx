import { Link, useParams } from "react-router-dom";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LoadError, Spinner } from "@/components/ui/states";
import { ReportMenu } from "@/features/reports/ReportMenu";
import { BlockButton } from "./BlockButton";
import { FollowButton } from "./FollowButton";
import { blockedMessage, useProfile } from "./queries";
import { UserPosts } from "./UserPosts";

export default function UserPage() {
  const { username = "" } = useParams();
  const { data: profile, isError, error, refetch } = useProfile(username);

  if (!profile) return isError ? <LoadError title={error.message} onRetry={() => refetch()} /> : <Spinner />;

  // No name or photo is sent here, and nothing else on the page applies.
  if ("blocked" in profile)
    return (
      <Card className="mx-auto flex max-w-md flex-col items-center gap-2 p-6 text-center">
        <h1 className="text-xl font-bold">{blockedMessage(profile.blockedByMe)}</h1>
        {profile.blockedByMe && <BlockButton username={username} blocking />}
      </Card>
    );

  return (
    <div className="space-y-8">
      <Card className="mx-auto flex max-w-md flex-col items-center gap-2 p-6 text-center">
        <Avatar src={profile.photo} name={profile.name} className="h-24 w-24" />
        <h1 className="break-words text-2xl font-bold">{profile.name}</h1>
        <p className="text-muted-foreground">@{profile.username}</p>
        <p className="text-sm">
          <strong>{profile.followerCount}</strong> {profile.followerCount === 1 ? "follower" : "followers"} ·{" "}
          <strong>{profile.followingCount}</strong> following
        </p>
        {profile.bio && <p className="whitespace-pre-line break-words">{profile.bio}</p>}
        {!profile.isMe && (
          <div className="flex items-end gap-1">
            <FollowButton username={username} following={profile.isFollowing} />
            <BlockButton username={username} blocking={false} />
            <ReportMenu targetType="user" targetId={username} />
          </div>
        )}
        {profile.isMe && (
          <Button asChild size="sm" variant="outline" className="mt-2">
            <Link to="/profile">Edit profile</Link>
          </Button>
        )}
      </Card>
      <UserPosts key={username} username={username} />
    </div>
  );
}
