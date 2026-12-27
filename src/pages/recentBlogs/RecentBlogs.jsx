import { useLoaderData } from "react-router-dom";
import Postcard from "../allBlogs/Postcard";

const RecentBlogs = () => {
  const loaded = useLoaderData();

  if (!loaded) {
    return (
      <p className="text-center text-red-500 my-20">
        Recent posts could not be loaded. Please refresh in a moment.
      </p>
    );
  }

  // The server sends them newest first.
  const recentPosts = loaded.posts;

  return (
    <div>
      <h1 className="text-xl font-semibold md:text-2xl lg:text-3xl text-center mt-10 md:mt-32 mb-6 lg:mb-20">Recent Blog Posts</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3">
        {recentPosts.map((post) => (
          <Postcard key={post._id} post={post}></Postcard>
        ))}
      </div>
    </div>
  );
};

export default RecentBlogs;
