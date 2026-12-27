/* eslint-disable react/prop-types */
// AuthProvider.jsx 

import { createContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  getAuth,
  getRedirectResult,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { toast } from "react-toastify";
import app from "../firebase/firebase.config";
import { RETURN_TO } from "../firebase/googleSignIn";

const auth = getAuth(app);

export const AuthContext = createContext(null);

const AuthProvider = ({children}) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Updating a profile changes the same user object, so React has to be told.
  const [, setProfileVersion] = useState(0);
  const refreshUser = () => setProfileVersion((version) => version + 1);

  // Only the first load uses `loading`: a failed login never reaches onAuthStateChanged,
  // so setting it here would leave private pages spinning forever.
  const createUser = (email, password) => createUserWithEmailAndPassword(auth, email, password);
  const signIn = (email, password) => signInWithEmailAndPassword(auth, email, password);
  const logOut = () => signOut(auth);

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

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
      // console.log("user in the auth state changed", currentUser);
      
      setUser(currentUser);
      setLoading(false);
    });
    return () => {
      unSubscribe();
    }
  }, []);

  const userInfo = {
    user,
    loading,
    createUser,
    signIn,
    logOut,
    refreshUser

  }

  return (
    <AuthContext.Provider value={userInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;