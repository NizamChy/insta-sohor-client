import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/features/auth/useAuth";
import { useMe } from "./queries";

// Once per visit, someone without a username is taken to the page where one is chosen.
export const UsernamePrompt = () => {
  const { user } = useAuth();
  const { data: me } = useMe();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const needed = Boolean(user?.emailVerified && me && !me.username);

  useEffect(() => {
    if (!needed || pathname === "/profile") return;
    const key = `askedUsername:${user!.uid}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    navigate("/profile");
  }, [needed, pathname, navigate, user]);

  return null;
};
