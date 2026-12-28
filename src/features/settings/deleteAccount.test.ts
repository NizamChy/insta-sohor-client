import { MutationObserver, QueryClient } from "@tanstack/react-query";
import { FirebaseError } from "firebase/app";
import {
  deleteUser,
  EmailAuthProvider,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  type User,
} from "firebase/auth";
import { toast } from "sonner";
import { beforeEach, expect, test, vi } from "vitest";
import { api } from "@/lib/api";
import { deleteAccountMutation } from "./queries";

vi.mock("@/lib/api", () => ({ api: vi.fn() }));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
vi.mock("firebase/auth", () => ({
  deleteUser: vi.fn(),
  reauthenticateWithCredential: vi.fn(),
  reauthenticateWithPopup: vi.fn(),
  GoogleAuthProvider: class {},
  EmailAuthProvider: { credential: vi.fn(() => "the-credential") },
}));

// There is no DOM in the test setup, so the dialog's mutation is run without React.
const client = new QueryClient();
const remove = vi.spyOn(client, "removeQueries");
const clear = vi.spyOn(client, "clear");
const logOut = vi.fn(async () => {});
const onDeleted = vi.fn();

const userWith = (providerId: string) =>
  ({ email: "rahim@example.com", providerData: [{ providerId }] }) as unknown as User;

const run = (user: User, password?: string) =>
  new MutationObserver(client, deleteAccountMutation(client, { user, logOut, onDeleted })).mutate({
    password,
  });

// Every step of the deletion, in the order it was called.
const steps = () =>
  Object.entries({
    popup: reauthenticateWithPopup,
    password: reauthenticateWithCredential,
    wipe: api,
    deleteLogin: deleteUser,
    logOut,
    removePrivate: remove,
    clear,
    done: onDeleted,
  })
    .flatMap(([name, fn]) => vi.mocked(fn).mock.invocationCallOrder.map((at) => ({ name, at })))
    .sort((a, b) => a.at - b.at)
    .map(({ name }) => name);

const cleanup = ["wipe", "deleteLogin", "logOut", "removePrivate", "clear", "done"];

beforeEach(() => vi.resetAllMocks());

test("a Google user confirms in a popup, then data, login and caches are removed in order", async () => {
  const user = userWith("google.com");
  client.setQueryData(["private", "me", "u1"], {});

  await run(user);

  expect(steps()).toEqual(["popup", ...cleanup]);
  expect(reauthenticateWithPopup).toHaveBeenCalledWith(user, expect.any(Object));
  expect(reauthenticateWithCredential).not.toHaveBeenCalled();
  expect(api).toHaveBeenCalledWith("/me", { method: "DELETE" });
  expect(deleteUser).toHaveBeenCalledWith(user);
  expect(remove).toHaveBeenCalledWith({ queryKey: ["private"] });
});

test("a password user confirms with the typed password instead of a popup", async () => {
  const user = userWith("password");
  vi.mocked(EmailAuthProvider.credential).mockReturnValue("the-credential" as never);

  await run(user, "secret123");

  expect(EmailAuthProvider.credential).toHaveBeenCalledWith("rahim@example.com", "secret123");
  expect(reauthenticateWithCredential).toHaveBeenCalledWith(user, "the-credential");
  expect(steps()).toEqual(["password", ...cleanup]);
});

test.each([
  [
    "google.com",
    reauthenticateWithPopup,
    "auth/popup-closed-by-user",
    "The sign-in window was closed before you finished. Please try again.",
  ],
  [
    "google.com",
    reauthenticateWithPopup,
    "auth/popup-blocked",
    "Your browser blocked the sign-in window. Allow pop-ups for this site and try again.",
  ],
  ["password", reauthenticateWithCredential, "auth/invalid-credential", "Wrong email or password."],
])("a failed %s confirmation deletes nothing", async (providerId, reauth, code, message) => {
  vi.mocked(reauth).mockRejectedValue(new FirebaseError(code, "raw"));

  await expect(run(userWith(providerId), "wrong")).rejects.toThrow();

  expect(api).not.toHaveBeenCalled();
  expect(deleteUser).not.toHaveBeenCalled();
  expect(logOut).not.toHaveBeenCalled();
  expect(onDeleted).not.toHaveBeenCalled();
  expect(toast.error).toHaveBeenCalledWith(message);
});

test("a refused data wipe keeps the login", async () => {
  vi.mocked(api).mockRejectedValue(new Error("Could not reach the server"));

  await expect(run(userWith("google.com"))).rejects.toThrow();

  expect(deleteUser).not.toHaveBeenCalled();
  expect(logOut).not.toHaveBeenCalled();
  expect(toast.error).toHaveBeenCalledWith("Could not reach the server");
});

test("if only the login removal fails, the message says the data is already gone", async () => {
  vi.mocked(deleteUser).mockRejectedValue(new FirebaseError("auth/network-request-failed", "raw"));

  await expect(run(userWith("google.com"))).rejects.toThrow();

  expect(toast.error).toHaveBeenCalledWith("Your data was deleted, but your login could not be removed.");
  expect(onDeleted).not.toHaveBeenCalled();
});
