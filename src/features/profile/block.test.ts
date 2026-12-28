import { MutationObserver, QueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { beforeEach, expect, test, vi } from "vitest";
import { api } from "@/lib/api";
import { blockUser, unblockUser } from "./api";
import { blockedMessage, blockMutation } from "./queries";

vi.mock("@/lib/api", () => ({ api: vi.fn() }));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

// There is no DOM in the test setup, so the button's mutation is run without React.
const client = new QueryClient();
const invalidate = vi.spyOn(client, "invalidateQueries");
const remove = vi.spyOn(client, "removeQueries");
const invalidated = () => invalidate.mock.calls.map(([filters]) => filters?.queryKey);
const run = (block: boolean) => new MutationObserver(client, blockMutation(client, "rahim")).mutate(block);

beforeEach(() => vi.clearAllMocks());

test("blocking and unblocking use the block route of that username", async () => {
  await blockUser("a b");
  await unblockUser("a b");

  expect(api).toHaveBeenNthCalledWith(1, "/users/a%20b/block", { method: "PUT" });
  expect(api).toHaveBeenNthCalledWith(2, "/users/a%20b/block", { method: "DELETE" });
});

test.each([
  [true, "PUT"],
  [false, "DELETE"],
])("after block=%s the profile, posts and comments are asked for again", async (block, method) => {
  vi.mocked(api).mockResolvedValue({ ok: true });
  client.setQueryData(["posts", "list", "u1", "all", ""], { pages: [] });
  client.setQueryData(["private", "wishlist", "u1"], []);
  client.setQueryData(["users", "search", "u1", "rahim"], { users: [], total: 0 });

  await run(block);

  expect(api).toHaveBeenCalledWith("/users/rahim/block", { method });
  expect(invalidated()).toEqual([["posts"], ["comments"], ["profile"]]);
  // What is not on screen is dropped, so a blocked person's posts cannot flash back.
  expect(client.getQueryData(["posts", "list", "u1", "all", ""])).toBeUndefined();
  expect(client.getQueryData(["private", "wishlist", "u1"])).toBeUndefined();
  expect(client.getQueryData(["users", "search", "u1", "rahim"])).toBeUndefined();
  expect(remove).toHaveBeenCalled();
});

test("a refused block shows the server's message", async () => {
  vi.mocked(api).mockRejectedValue(new Error("You can't block yourself"));

  await expect(run(true)).rejects.toThrow();

  expect(toast.error).toHaveBeenCalledWith("You can't block yourself");
  expect(invalidate).not.toHaveBeenCalled();
});

test("the blocked profile message depends on who did the blocking", () => {
  expect(blockedMessage(true)).toBe("You blocked this user");
  expect(blockedMessage(false)).toBe("This profile isn't available");
});
