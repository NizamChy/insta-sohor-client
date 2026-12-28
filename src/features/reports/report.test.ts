import { MutationObserver, QueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { beforeEach, expect, test, vi } from "vitest";
import { api, ApiError } from "@/lib/api";
import { reportMutation } from "./queries";

vi.mock("@/lib/api", () => ({
  api: vi.fn(),
  ApiError: class extends Error {
    constructor(
      message: string,
      public status: number,
    ) {
      super(message);
    }
  },
}));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

// There is no DOM in the test setup, so the dialog's mutation is run without React.
const submit = (input: Parameters<typeof reportMutation.mutationFn>[0]) =>
  new MutationObserver(new QueryClient(), reportMutation).mutate(input);

beforeEach(() => vi.clearAllMocks());

test("a report posts the chosen reason and shows the success toast", async () => {
  vi.mocked(api).mockResolvedValue({ ok: true });
  const input = { targetType: "user", targetId: "rahim", reason: "harassment" } as const;

  await submit(input);

  expect(api).toHaveBeenCalledWith("/reports", { method: "POST", body: input });
  expect(toast.success).toHaveBeenCalledWith("Thanks — we'll take a look");
});

test("a refused report shows the server's message", async () => {
  vi.mocked(api).mockRejectedValue(new ApiError("You can't report yourself", 400));

  await expect(submit({ targetType: "post", targetId: "p1", reason: "spam" })).rejects.toThrow();

  expect(toast.error).toHaveBeenCalledWith("You can't report yourself");
  expect(toast.success).not.toHaveBeenCalled();
});
