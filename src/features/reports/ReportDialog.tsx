import * as Dialog from "@radix-ui/react-alert-dialog";
import type { FormEvent, RefObject } from "react";
import { Button } from "@/components/ui/button";
import { Field, Textarea } from "@/components/ui/field";
import { REASONS, type Reason, type TargetType } from "./api";
import { useReport } from "./queries";

const LABELS: Record<Reason, string> = {
  spam: "Spam",
  harassment: "Harassment",
  nudity: "Nudity",
  other: "Something else",
};

interface ReportDialogProps {
  targetType: TargetType;
  targetId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  // Opened from a menu item that is gone by now, so focus goes back to the menu's button.
  returnFocusRef: RefObject<HTMLButtonElement | null>;
}

export const ReportDialog = ({
  targetType,
  targetId,
  open,
  onOpenChange,
  returnFocusRef,
}: ReportDialogProps) => {
  const report = useReport();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const note = String(form.get("note")).trim();
    report.mutate(
      { targetType, targetId, reason: form.get("reason") as Reason, ...(note && { note }) },
      { onSuccess: () => onOpenChange(false) },
    );
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50 animate-in fade-in-0" />
        <Dialog.Content
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            returnFocusRef.current?.focus();
          }}
          className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border bg-card p-5 text-left shadow-xl"
        >
          <Dialog.Title className="text-lg font-bold">Report this {targetType}</Dialog.Title>
          <Dialog.Description className="mt-2 text-muted-foreground">
            Tell us what is wrong. They won't know who reported it.
          </Dialog.Description>
          <form onSubmit={submit} className="mt-4 flex flex-col gap-4">
            <fieldset>
              <legend className="text-sm font-semibold">Reason</legend>
              {REASONS.map((reason) => (
                <label key={reason} className="flex cursor-pointer items-center gap-2 py-1">
                  <input type="radio" name="reason" value={reason} required className="h-4 w-4" />
                  {LABELS[reason]}
                </label>
              ))}
            </fieldset>
            <Field label="Note (optional)">
              {(props) => <Textarea {...props} name="note" rows={3} maxLength={500} />}
            </Field>
            <div className="flex justify-end gap-2">
              <Dialog.Cancel asChild>
                <Button variant="outline" size="sm">
                  Cancel
                </Button>
              </Dialog.Cancel>
              <Button type="submit" size="sm" disabled={report.isPending}>
                Submit report
              </Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
