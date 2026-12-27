import { GoogleAuthProvider, signInWithPopup, signInWithRedirect } from "firebase/auth";
import { auth, useRedirectSignIn } from "@/lib/firebase";

export const RETURN_TO = "returnTo";

// With a redirect the page is left and AuthProvider finishes the job on return.
export const signInWithGoogle = async (returnTo: string): Promise<string | undefined> => {
  const provider = new GoogleAuthProvider();
  if (useRedirectSignIn) {
    sessionStorage.setItem(RETURN_TO, returnTo);
    await signInWithRedirect(auth, provider);
    return;
  }
  await signInWithPopup(auth, provider);
  return returnTo;
};
