import { GoogleAuthProvider, getAuth, signInWithPopup, signInWithRedirect } from "firebase/auth";
import app, { useRedirectSignIn } from "./firebase.config";

export const RETURN_TO = "returnTo";

// With a redirect the page is left and AuthProvider finishes the job on return.
export const signInWithGoogle = (returnTo) => {
  const auth = getAuth(app);
  const provider = new GoogleAuthProvider();
  if (useRedirectSignIn) {
    sessionStorage.setItem(RETURN_TO, returnTo);
    return signInWithRedirect(auth, provider);
  }
  return signInWithPopup(auth, provider).then(() => returnTo);
};
