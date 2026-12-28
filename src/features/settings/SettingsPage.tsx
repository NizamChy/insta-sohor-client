import { Card } from "@/components/ui/card";
import { DeleteAccountDialog } from "./DeleteAccountDialog";

export default function SettingsPage() {
  return (
    <div>
      <h1 className="page-title">Settings</h1>

      <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
        {/* Privacy controls come in a later phase. */}
        <Card className="p-4 opacity-60" aria-disabled="true">
          <h2 className="font-bold">Privacy</h2>
          <p className="mt-1 text-sm text-muted-foreground">Coming soon.</p>
        </Card>

        <Card className="p-4">
          <h2 className="font-bold">Delete account</h2>
          <p className="mb-3 mt-1 text-sm text-muted-foreground">
            Permanently remove your account and all your data. This cannot be undone.
          </p>
          <DeleteAccountDialog />
        </Card>
      </div>
    </div>
  );
}
