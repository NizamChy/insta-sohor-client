import { getAuth } from "firebase/auth";
import app from "./firebase/firebase.config";

const API_URL = import.meta.env.VITE_API_URL || "https://insta-sohor-server.vercel.app";

export async function api(path, { method = "GET", body } = {}) {
  const headers = {};
  if (body) headers["content-type"] = "application/json";

  // The token is what the server trusts; it ignores any email sent in a body.
  const auth = getAuth(app);
  await auth.authStateReady(); // on a fresh page load the login is restored first
  const user = auth.currentUser;
  // Just after the verification link is clicked, the saved token still says unverified.
  if (user && !user.emailVerified && method !== "GET") {
    await user.reload();
    if (user.emailVerified) await user.getIdToken(true);
  }
  if (user) headers.authorization = `Bearer ${await user.getIdToken()}`;

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body && JSON.stringify(body),
    });
  } catch {
    throw Object.assign(new Error("Could not reach the server"), { status: 0 });
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const message = data?.message || "Something went wrong";
    throw Object.assign(new Error(message), { status: response.status });
  }
  return data;
}

// For route loaders: hand the router a Response so the error page knows the status.
export const load = (path) =>
  api(path).catch((error) => {
    throw new Response(error.message, { status: error.status || 503 });
  });

export const PAGE_SIZE = 9;

export const postsPath = ({ page = 1, limit = PAGE_SIZE, category = "All", search = "" } = {}) =>
  `/allposts?${new URLSearchParams({ page, limit, category, search })}`;
