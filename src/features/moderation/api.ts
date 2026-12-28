import type { Reason, TargetType } from "@/features/reports/api";
import { api } from "@/lib/api";

interface Author {
  name: string;
  username: string | null;
  photo: string;
}

interface Group<Type extends TargetType, Preview> {
  targetType: Type;
  count: number;
  reasons: Reason[];
  // Null when the post, comment or profile no longer exists.
  preview: Preview | null;
  reportIds: string[];
}

// One entry per reported thing. A user's targetId is the username, or null without one.
export type ReportGroup =
  | (Group<"post", { text: string; image: string; author: Author }> & { targetId: string })
  | (Group<"comment", { comment: string; author: Author }> & { targetId: string })
  | (Group<"user", Author> & { targetId: string | null });

export const listReports = () => api<{ targets: ReportGroup[] }>("/admin/reports?status=open");

export const dismissReport = (id: string) =>
  api(`/admin/reports/${encodeURIComponent(id)}/dismiss`, { method: "POST" });

export const deleteReportedContent = (targetType: "post" | "comment", targetId: string) =>
  api(`/admin/reports/${targetType}/${encodeURIComponent(targetId)}/content`, { method: "DELETE" });
