import type { User } from "firebase/auth";

export type ReauthMethod = "google" | "password" | "other";

// How this person can prove who they are before deleting the account. Google wins
// when both are linked, because it needs no password typed.
export const reauthMethodFor = (user: User): ReauthMethod => {
  const providers = user.providerData.map((provider) => provider.providerId);
  if (providers.includes("google.com")) return "google";
  if (providers.includes("password")) return "password";
  return "other";
};

export const canConfirmDelete = ({
  phrase,
  method,
  password,
}: {
  phrase: string;
  method: ReauthMethod;
  password: string;
}): boolean => phrase.trim() === "delete" && (method !== "password" || password.length > 0);
