import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../providers/AuthProvider";
import Avatar from "../../components/ui/Avatar";

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="mx-auto max-w-md">
      <h1 className="page-title">My Profile</h1>
      <div className="card-surface flex flex-col items-center gap-2 p-8 text-center">
        <Avatar src={user?.photoURL} name={user?.displayName} className="h-24 w-24" />
        <h2 className="break-words text-2xl font-bold">{user?.displayName || "No name yet"}</h2>
        <p className="break-all text-gray-500">{user?.email}</p>
        <div className="mt-4 flex gap-3">
          <Link to="/addblog" className="btn btn-brand btn-sm">New post</Link>
          <Link to="/wishlist" className="btn btn-outline btn-sm">Wishlist</Link>
        </div>
      </div>
    </div>
  );
};

export default Profile;
