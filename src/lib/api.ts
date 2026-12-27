import { auth } from "./firebase";

const API_URL = import.meta.env.VITE_API_URL || "https://insta-sohor-server.vercel.app";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

export async function api<T>(
  path: string,
  { method = "GET", body }: { method?: string; body?: unknown } = {},
) {
  const headers: Record<string, string> = {};
  if (body) headers["content-type"] = "application/json";

  // The token is what the server trusts; it ignores any email sent in a body.
  await auth.authStateReady(); // on a fresh page load the login is restored first
  const user = auth.currentUser;
  // Just after the verification link is clicked, the saved token still says unverified.
  if (user && !user.emailVerified && method !== "GET") {
    await user.reload();
    if (user.emailVerified) await user.getIdToken(true);
  }
  if (user) headers.authorization = `Bearer ${await user.getIdToken()}`;

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError("Could not reach the server", 0);
  }

  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const message = (data as { message?: string } | null)?.message || "Something went wrong";
    throw new ApiError(message, response.status);
  }
  return data as T;
}
