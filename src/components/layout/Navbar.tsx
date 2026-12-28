import { Menu } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { NavbarSearch } from "@/components/layout/NavbarSearch";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/features/auth/useAuth";
import { useMe } from "@/features/profile/queries";
import { cn } from "@/lib/utils";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/wishlist", label: "Wishlist" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "block w-full rounded-lg px-3 py-2 font-medium",
    isActive ? "bg-gradient-to-r from-rose-700 to-pink-600 text-white" : "hover:bg-muted",
  );

export const Navbar = () => {
  const { user, loading, logOut } = useAuth();
  const { data: me } = useMe();

  return (
    <header className="sticky top-0 z-20 border-b bg-card">
      <nav className="mx-auto flex max-w-screen-xl items-center gap-2 px-4 py-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
              <Menu className="h-6 w-6" aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            {LINKS.map(({ to, label }) => (
              <DropdownMenuItem key={to} asChild className="p-0">
                <NavLink to={to} end={to === "/"} className={linkClass}>
                  {label}
                </NavLink>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Link to="/" className="shrink-0">
          <img className="h-10 w-auto md:h-12" src="/images/Logo.png" alt="Insta Sohor home" />
        </Link>

        <ul className="mx-auto hidden gap-1 lg:flex">
          {LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end={to === "/"} className={linkClass}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* People search is for signed-in users only. */}
        {user && <NavbarSearch className="ml-auto lg:ml-0" />}

        <div className={cn("flex items-center gap-2 lg:ml-0", !user && "ml-auto")}>
          {!user && !loading && (
            <>
              <Button asChild size="sm">
                <Link to="/login">Log in</Link>
              </Button>
              <Button asChild size="sm" variant="outline" className="hidden sm:inline-flex">
                <Link to="/register">Register</Link>
              </Button>
            </>
          )}
          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full" aria-label="Account menu">
                  <Avatar src={me?.photo || user.photoURL} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <div className="px-3 py-1">
                  <p className="truncate font-semibold">{me?.name || user.displayName}</p>
                  <p className="truncate text-sm text-muted-foreground">{user.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild className="p-0">
                  <NavLink to="/profile" className={linkClass}>
                    Profile
                  </NavLink>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="p-0">
                  <NavLink to="/settings" className={linkClass}>
                    Settings
                  </NavLink>
                </DropdownMenuItem>
                {me?.isAdmin && (
                  <DropdownMenuItem asChild className="p-0">
                    <NavLink to="/admin" className={linkClass}>
                      Admin
                    </NavLink>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem className="text-destructive" onSelect={() => logOut().catch(console.error)}>
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </nav>
    </header>
  );
};
