/* eslint-disable react/prop-types */
import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../providers/AuthProvider";
import Avatar from "../ui/Avatar";

const Card = ({ title, author, to, linkLabel, children }) => (
  <article className="card-surface flex flex-col gap-4 p-5">
    <h3 className="text-xl font-bold">{title}</h3>
    <p className="text-gray-600">{children}</p>
    <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <Avatar className="h-8 w-8" />
        <span className="font-medium">{author}</span>
      </div>
      <Link to={to} className="link link-hover font-medium text-pink-700">{linkLabel} &rarr;</Link>
    </div>
  </article>
);

const PopularBlog = () => {
  const { user } = useContext(AuthContext);

  return (
    <section className="my-10">
      <h2 className="section-title">Our Community</h2>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Give us your feedback" author="Nizam Chowdhury" to={user ? "/allblogs" : "/login"} linkLabel="Let's connect">
          We are committed to continually enhancing our app&apos;s features, security, and user experience to ensure that InstaSohor remains a safe and enjoyable space for sharing moments, ideas, and memories. Thank you for joining us on this exciting journey as we shape the future of social networking together.
        </Card>
        <Card title="Join us now" author="Naima Azam" to={user ? "/addblog" : "/register"} linkLabel={user ? "Share a post" : "Register"}>
          Welcome to InstaSohor, where you can freely express your thoughts and stay updated on what others are sharing. Explore a wide range of categories that cater to your interests and connect with a global community. InstaSohor is your gateway to sharing, discovering, and connecting with the world.
        </Card>
      </div>
    </section>
  );
};

export default PopularBlog;
