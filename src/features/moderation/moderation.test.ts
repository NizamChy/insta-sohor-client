import { MutationObserver, QueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { beforeEach, expect, test, vi } from "vitest";
import { keepInMe } from "@/features/profile/queries";
import { api } from "@/lib/api";
import { listReports } from "./api";
import { deleteContentMutation, dismissMutation } from "./queries";

vi.mock("@/lib/api", () => ({ api: vi.fn() }));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

// There is no DOM in the test setup, so the page's mutations are run without React.
const client = new QueryClient();
const invalidate = vi.spyOn(client, "invalidateQueries");
const remove = vi.spyOn(client, "removeQueries");
const invalidated = () => invalidate.mock.calls.map(([filters]) => filters?.queryKey);

beforeEach(() => vi.clearAllMocks());

test("the open reports are asked for", async () => {
  vi.mocked(api).mockResolvedValue({ targets: [] });

  await expect(listReports()).resolves.toEqual({ targets: [] });

  expect(api).toHaveBeenCalledWith("/admin/reports?status=open");
});

test("deleting a reported post calls the content endpoint and refreshes reports and feeds", async () => {
  vi.mocked(api).mockResolvedValue({ ok: true });

  await new MutationObserver(client, deleteContentMutation(client)).mutate({
    targetType: "post",
    targetId: "p1",
  });

  expect(api).toHaveBeenCalledWith("/admin/reports/post/p1/content", { method: "DELETE" });
  expect(invalidated()).toEqual([["posts"], ["comments"], ["private", "reports"]]);
  expect(remove).toHaveBeenCalledWith({ queryKey: ["private", "wishlist"] });
  expect(toast.success).toHaveBeenCalledWith("Content deleted.");
});

test("dismissing a group dismisses each of its reports", async () => {
  vi.mocked(api).mockResolvedValue({ ok: true });

  await new MutationObserver(client, dismissMutation(client)).mutate(["r1", "r2"]);

  expect(api).toHaveBeenCalledWith("/admin/reports/r1/dismiss", { method: "POST" });
  expect(api).toHaveBeenCalledWith("/admin/reports/r2/dismiss", { method: "POST" });
  expect(invalidated()).toEqual([["private", "reports"]]);
  expect(toast.success).toHaveBeenCalledWith("Report dismissed.");
});

test("a failed action shows the message and still refreshes the list", async () => {
  vi.mocked(api).mockRejectedValue(new Error("Post not found"));

  await expect(
    new MutationObserver(client, deleteContentMutation(client)).mutate({
      targetType: "post",
      targetId: "gone",
    }),
  ).rejects.toThrow();

  expect(toast.error).toHaveBeenCalledWith("Post not found");
  expect(invalidated()).toContainEqual(["private", "reports"]);
});

test("a profile update keeps isAdmin in the cached me", () => {
  client.setQueryData(["private", "me", "u1"], { name: "Old", isAdmin: true });

  keepInMe(client, "u1", { username: "a", name: "New", photo: "", bio: "", createdAt: "" });

  expect(client.getQueryData(["private", "me", "u1"])).toMatchObject({ name: "New", isAdmin: true });
});
