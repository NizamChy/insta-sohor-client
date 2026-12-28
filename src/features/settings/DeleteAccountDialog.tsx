import * as Dialog from "@radix-ui/react-alert-dialog";
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { useAuth } from "@/features/auth/useAuth";
import { useDeleteAccount } from "./queries";
import { canConfirmDelete, reauthMethodFor } from "./reauth";

export const DeleteAccountDialog = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [phrase, setPhrase] = useState("");
  const [password, setPassword] = useState("");
  // Given to the hook, not to mutate(): the page may be gone by the time deletion ends.
  const remove = useDeleteAccount({ onDeleted: () => navigate("/", { replace: true }) });

  if (!user) return null;

  const method = reauthMethodFor(user);
  const ready = canConfirmDelete({ phrase, method, password });

  // Closing half way would hide a deletion that is still running.
  const changeOpen = (next: boolean) => {
    if (remove.isPending) return;
    setOpen(next);
    setPhrase("");
    setPassword("");
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Failures are reported by the mutation itself.
    if (ready && !remove.isPending) remove.mutate({ password });
  };

  return (
    <Dialog.Root open={open} onOpenChange={changeOpen}>
      <Dialog.Trigger asChild>
        <Button variant="destructive" size="sm">
          Delete account
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50 animate-in fade-in-0" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border bg-card p-5 text-left shadow-xl">
          <Dialog.Title className="text-lg font-bold">Delete your account?</Dialog.Title>
          <Dialog.Description className="mt-2 text-muted-foreground">
            This permanently deletes your account and all your data. It cannot be undone.
            {method === "google" &&
              " You will be asked to confirm with Google first; if you close that window, nothing is deleted."}
          </Dialog.Description>
          <form onSubmit={submit} className="mt-4 flex flex-col gap-4">
            <Field label='Type "delete" to confirm'>
              {(props) => (
                <Input
                  {...props}
                  value={phrase}
                  onChange={(event) => setPhrase(event.target.value)}
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  disabled={remove.isPending}
                />
              )}
            </Field>
            {method === "password" && (
              <Field label="Your password">
                {(props) => (
                  <Input
                    {...props}
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                    disabled={remove.isPending}
                  />
                )}
              </Field>
            )}
            <div className="flex justify-end gap-2">
              <Dialog.Cancel asChild>
                <Button variant="outline" size="sm" disabled={remove.isPending}>
                  Cancel
                </Button>
              </Dialog.Cancel>
              <Button type="submit" variant="destructive" size="sm" disabled={!ready || remove.isPending}>
                {remove.isPending ? "Deleting..." : "Delete forever"}
              </Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
