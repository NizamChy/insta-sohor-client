import type { User } from "firebase/auth";
import { expect, test } from "vitest";
import { canConfirmDelete, reauthMethodFor } from "./reauth";

const userWith = (...ids: string[]) =>
  ({ providerData: ids.map((providerId) => ({ providerId })) }) as unknown as User;

test.each([
  [["google.com"], "google"],
  [["password"], "password"],
  [["password", "google.com"], "google"],
  [["facebook.com"], "other"],
  [[], "other"],
])("providers %j re-authenticate as %s", (ids, method) => {
  expect(reauthMethodFor(userWith(...ids))).toBe(method);
});

test.each([
  ["", "google", "", false],
  ["remove", "google", "", false],
  ["Delete", "google", "", false],
  ["remove", "password", "secret", false],
  ["delete", "google", "", true],
  [" delete ", "google", "", true],
  ["delete", "other", "", true],
  ["delete", "password", "", false],
  ["delete", "password", "secret", true],
] as const)("phrase %j, method %s, password %j can confirm: %s", (phrase, method, password, expected) => {
  expect(canConfirmDelete({ phrase, method, password })).toBe(expected);
});
