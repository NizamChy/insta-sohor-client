import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo";
import { AuthContext } from "../../providers/AuthProvider";
import Avatar from "../ui/Avatar";
import { MenuIcon } from "../ui/Icons";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/addblog", label: "New Post" },
  { to: "/allblogs", label: "All Posts" },
  { to: "/featured", label: "Featured" },
  { to: "/wishlist", label: "Wishlist" },
];

const linkClass = ({ isActive }) =>
  `block rounded-lg px-3 py-2 font-medium ${
    isActive ? "bg-gradient-to-r from-rose-700 to-pink-600 text-white" : "hover:bg-gray-100"
  }`;

// The dropdowns stay open while something inside has focus.
const close = () => document.activeElement?.blur();

const Navbar = () => {
  const { user, loading, logOut } = useContext(AuthContext);

  const handleSignOut = () => {
    close();
    logOut().catch(console.error);
  };

  return (
    <header className="sticky top-0 z-20 border-b bg-white">
      <nav className="mx-auto flex max-w-screen-xl items-center gap-2 px-4 py-2">
        <div className="dropdown lg:hidden">
          <div role="button" tabIndex={0} className="btn btn-square btn-ghost btn-sm" aria-label="Open menu">
            <MenuIcon className="h-6 w-6" />
          </div>
          <ul tabIndex={0} className="dropdown-content z-30 mt-3 w-52 space-y-1 rounded-box border bg-white p-2 shadow-lg">
            {LINKS.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} end={to === "/"} className={linkClass} onClick={close}>{label}</NavLink>
              </li>
            ))}
          </ul>
        </div>

        <Logo />

        <ul className="mx-auto hidden gap-1 lg:flex">
          {LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end={to === "/"} className={linkClass}>{label}</NavLink>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          {!user && !loading && (
            <>
              <Link to="/login" className="btn btn-brand btn-sm">Log in</Link>
              <Link to="/register" className="btn btn-outline btn-sm hidden sm:inline-flex">Register</Link>
            </>
          )}
          {user && (
            <div className="dropdown dropdown-end">
              <div role="button" tabIndex={0} className="btn btn-circle btn-ghost" aria-label="Account menu">
                <Avatar src={user.photoURL} className="h-10 w-10" />
              </div>
              <div tabIndex={0} className="dropdown-content z-30 mt-3 w-64 rounded-box border bg-white p-3 shadow-lg">
                <p className="truncate font-semibold">{user.displayName}</p>
                <p className="truncate text-sm text-gray-500">{user.email}</p>
                <hr className="my-2" />
                <NavLink to="/profile" className={linkClass} onClick={close}>Profile</NavLink>
                <button type="button" onClick={handleSignOut} className="block w-full rounded-lg px-3 py-2 text-left font-medium text-rose-700 hover:bg-gray-100">
                  Log out
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
