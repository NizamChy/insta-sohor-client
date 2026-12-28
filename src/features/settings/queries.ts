import { useMutation, useQueryClient, type QueryClient } from "@tanstack/react-query";
import { FirebaseError } from "firebase/app";
import {
  deleteUser,
  EmailAuthProvider,
  GoogleAuthProvider,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  type User,
} from "firebase/auth";
import { toast } from "sonner";
import { authMessage } from "@/features/auth/authErrors";
import { useAuth } from "@/features/auth/useAuth";
import { deleteMe } from "./api";
import { reauthMethodFor } from "./reauth";

// Firebase only removes a login that was confirmed a moment ago.
const reauthenticate = async (user: User, password = "") => {
  const method = reauthMethodFor(user);
  // A popup even where sign-in redirects: leaving the page would stop the deletion half way.
  if (method === "google") await reauthenticateWithPopup(user, new GoogleAuthProvider());
  if (method === "password") {
    await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email ?? "", password));
  }
  // The app offers no other sign-in, so there is nothing else to ask for.
};

interface DeleteAccountOptions {
  // Removing the login signs the person out, which can take the page off screen before
  // the end, so this belongs to the mutation and not to a single mutate() call.
  onDeleted?: () => void;
}

export const deleteAccountMutation = (
  client: QueryClient,
  { user, logOut, onDeleted }: DeleteAccountOptions & { user: User | null; logOut: () => Promise<void> },
) => ({
  mutationFn: async ({ password }: { password?: string }) => {
    if (!user) throw new Error("Please log in again.");
    await reauthenticate(user, password);
    // The data goes first, while the login can still vouch for the request.
    await deleteMe();
    try {
      await deleteUser(user);
    } catch (cause) {
      throw new Error("Your data was deleted, but your login could not be removed.", { cause });
    }
    await logOut();
    client.removeQueries({ queryKey: ["private"] });
    client.clear();
  },
  onSuccess: () => onDeleted?.(),
  onError: (error: Error) => {
    toast.error(error instanceof FirebaseError ? authMessage(error) : error.message);
  },
});

export const useDeleteAccount = (options: DeleteAccountOptions = {}) => {
  const client = useQueryClient();
  const { user, logOut } = useAuth();
  return useMutation(deleteAccountMutation(client, { ...options, user, logOut }));
};
