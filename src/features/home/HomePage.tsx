import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CommunityCards } from "./CommunityCards";
import { Hero } from "./Hero";
import { Newsletter } from "./Newsletter";
import { RecentPosts } from "./RecentPosts";

export default function HomePage() {
  return (
    <>
      <Hero />
      <RecentPosts />
      <div className="my-8 text-center">
        <Button asChild>
          <Link to="/allblogs">See all posts</Link>
        </Button>
      </div>
      <Newsletter />
      <CommunityCards />
    </>
  );
}
