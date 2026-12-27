import { Link } from "react-router-dom";

const GoToBlogs = () => (
  <div className="my-8 text-center">
    <Link to="/allblogs" className="btn btn-brand">See all posts</Link>
  </div>
);

export default GoToBlogs;
