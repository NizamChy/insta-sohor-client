import { QueryClient, QueryObserver } from "@tanstack/react-query";
import { beforeEach, expect, test, vi } from "vitest";
import { api } from "@/lib/api";
import { fetchUserSearch } from "./api";
import { userSearchQuery } from "./queries";

vi.mock("@/lib/api", () => ({ api: vi.fn() }));

// There is no DOM in the test setup, so the hook's query is run without React.
const run = (q: string) => {
  const observer = new QueryObserver(new QueryClient(), userSearchQuery(q, "u1"));
  return observer.subscribe(() => {});
};

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(api).mockResolvedValue({ users: [], total: 0 });
});

test("useUserSearch is disabled below 2 chars", async () => {
  const stops = ["a", "", "  a  "].map(run);
  await Promise.resolve();

  expect(api).not.toHaveBeenCalled();
  stops.forEach((stop) => stop());
});

test("useUserSearch fetches with q and page when enabled", async () => {
  const stop = run("bob");

  await vi.waitFor(() => expect(api).toHaveBeenCalledTimes(1));
  expect(api).toHaveBeenCalledWith("/users?q=bob&page=1");
  stop();
});

test("fetchUserSearch encodes the query string", async () => {
  await fetchUserSearch("a b&c");

  expect(api).toHaveBeenCalledWith("/users?q=a+b%26c&page=1");
});
