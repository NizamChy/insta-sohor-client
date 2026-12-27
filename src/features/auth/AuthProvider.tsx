import {
  createUserWithEmailAndPassword,
  getRedirectResult,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import { useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { auth } from "@/lib/firebase";
import { queryClient } from "@/lib/queryClient";
import { AuthContext, type AuthState } from "./context";
import { RETURN_TO } from "./googleSignIn";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [, setProfileVersion] = useState(0);

  // Back from the Google redirect: go to the page the visitor was heading for.
  useEffect(() => {
    getRedirectResult(auth)
      .then((result) => {
        const to = sessionStorage.getItem(RETURN_TO);
        sessionStorage.removeItem(RETURN_TO);
        if (result && to) window.location.replace(to);
      })
      .catch((error) => {
        console.error(error);
        toast.error("Google sign-in failed. Please try again.");
      });
  }, []);

  useEffect(
    () =>
      onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
        setLoading(false);
        // Whatever was fetched for one person must not be shown to the next.
        if (!currentUser) queryClient.removeQueries({ queryKey: ["private"] });
      }),
    [],
  );

  // Only the first load uses `loading`: a failed login never reaches onAuthStateChanged,
  // so setting it here would leave private pages spinning forever.
  const value: AuthState = {
    user,
    loading,
    createUser: (email, password) => createUserWithEmailAndPassword(auth, email, password),
    signIn: (email, password) => signInWithEmailAndPassword(auth, email, password),
    logOut: () => signOut(auth),
    refreshUser: () => setProfileVersion((version) => version + 1),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
