import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { reportTarget } from "./api";

export const reportMutation = {
  mutationFn: reportTarget,
  onSuccess: () => {
    toast.success("Thanks — we'll take a look");
  },
  onError: (error: Error) => {
    toast.error(error.message);
  },
};

export const useReport = () => useMutation(reportMutation);
