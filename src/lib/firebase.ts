import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// On the hosted site the sign-in handler is served from the same domain, so Google
// sign-in can use a full page redirect (the popup did not fit on small screens).
const hostedDomains = ["insta-sohor.web.app", "insta-sohor.firebaseapp.com"];
export const useRedirectSignIn = hostedDomains.includes(window.location.hostname);

const app = initializeApp({
  apiKey: import.meta.env.VITE_apiKey,
  authDomain: useRedirectSignIn ? window.location.hostname : import.meta.env.VITE_authDomain,
  projectId: import.meta.env.VITE_projectId,
  storageBucket: import.meta.env.VITE_storageBucket,
  messagingSenderId: import.meta.env.VITE_messagingSenderId,
  appId: import.meta.env.VITE_appId,
});

export const auth = getAuth(app);
