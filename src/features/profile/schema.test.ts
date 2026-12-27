import { expect, test } from "vitest";
import { profileSchema } from "./schema";

const valid = { username: "Rahim_1", name: "Rahim", bio: "" };

test("a username is lowercased", () => {
  expect(profileSchema.parse(valid).username).toBe("rahim_1");
});

test.each(["ab", "a b c", "rahim!", "x".repeat(21)])("the username %s is refused", (username) => {
  expect(profileSchema.safeParse({ ...valid, username }).success).toBe(false);
});
