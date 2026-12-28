import { useMutation, useQuery, useQueryClient, type QueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/features/auth/useAuth";
import { deleteReportedContent, dismissReport, listReports } from "./api";

const REPORTS = ["private", "reports"];

export const useReports = (enabled: boolean) => {
  const uid = useAuth().user?.uid;
  return useQuery({ queryKey: [...REPORTS, uid], queryFn: listReports, enabled });
};

const onError = (error: Error) => {
  toast.error(error.message);
};

// The list is refreshed after a failure too: some of a group may already be handled.
// Returning the refresh keeps the buttons disabled until the new list is on screen.
export const dismissMutation = (client: QueryClient) => ({
  mutationFn: (reportIds: string[]) => Promise.all(reportIds.map(dismissReport)),
  onSuccess: () => {
    toast.success("Report dismissed.");
  },
  onError,
  onSettled: () => client.invalidateQueries({ queryKey: REPORTS }),
});

export const deleteContentMutation = (client: QueryClient) => ({
  mutationFn: ({ targetType, targetId }: { targetType: "post" | "comment"; targetId: string }) =>
    deleteReportedContent(targetType, targetId),
  onSuccess: () => {
    toast.success("Content deleted.");
    // Feeds, comment counts and saved copies may still show what was deleted.
    client.invalidateQueries({ queryKey: ["posts"] });
    client.invalidateQueries({ queryKey: ["comments"] });
    client.removeQueries({ queryKey: ["private", "wishlist"] });
  },
  onError,
  onSettled: () => client.invalidateQueries({ queryKey: REPORTS }),
});

export const useDismissReports = () => useMutation(dismissMutation(useQueryClient()));
export const useDeleteReportedContent = () => useMutation(deleteContentMutation(useQueryClient()));
