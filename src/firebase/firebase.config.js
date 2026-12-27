// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// On the hosted site the sign-in handler is served from the same domain, so Google
// sign-in can use a full page redirect (the popup did not fit on small screens).
const hostedDomains = ["insta-sohor.web.app", "insta-sohor.firebaseapp.com"];
export const useRedirectSignIn = hostedDomains.includes(window.location.hostname);

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:import.meta.env.VITE_apiKey,
  authDomain: useRedirectSignIn ? window.location.hostname : import.meta.env.VITE_authDomain,
  projectId:import.meta.env.VITE_projectId,
  storageBucket:import.meta.env.VITE_storageBucket,
  messagingSenderId:import.meta.env.VITE_messagingSenderId,
  appId:import.meta.env.VITE_appId
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;