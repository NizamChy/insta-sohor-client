import { useLoaderData } from "react-router-dom";
import Postcard from "../allBlogs/Postcard";
import PostGrid from "../../components/post/PostGrid";
import { EmptyState } from "../../components/ui/States";

const RecentBlogs = () => {
  const loaded = useLoaderData();

  if (!loaded) {
    return <EmptyState title="Recent posts could not be loaded. Please refresh in a moment." />;
  }

  return (
    <section>
      <h2 className="section-title">Recent Posts</h2>
      {loaded.posts.length === 0 && <EmptyState title="No posts yet" />}
      {/* The server sends them newest first. */}
      <PostGrid>
        {loaded.posts.map((post) => (
          <Postcard key={post._id} post={post}></Postcard>
        ))}
      </PostGrid>
    </section>
  );
};

export default RecentBlogs;
