import { api } from "@/lib/api";

export const REASONS = ["spam", "harassment", "nudity", "other"] as const;
export type Reason = (typeof REASONS)[number];

export type TargetType = "post" | "comment" | "user";

// For a user, targetId is the username: the client never has a uid.
export const reportTarget = (input: {
  targetType: TargetType;
  targetId: string;
  reason: Reason;
  note?: string;
}) => api<{ ok: true }>("/reports", { method: "POST", body: input });
