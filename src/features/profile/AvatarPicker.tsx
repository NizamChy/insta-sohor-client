import { Camera } from "lucide-react";
import { useRef, useState, type ChangeEvent } from "react";
import { toast } from "sonner";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { compressImage } from "@/lib/compressImage";
import { useUploadAvatar } from "./queries";

export const AvatarPicker = ({
  photo,
  name,
  disabled,
}: {
  photo: string;
  name: string;
  disabled: boolean;
}) => {
  const input = useRef<HTMLInputElement>(null);
  const upload = useUploadAvatar();
  const [busy, setBusy] = useState(false);

  const choose = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Cleared, so picking the same file again still counts as a change.
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    try {
      await upload.mutateAsync(await compressImage(file));
      toast.success("Your photo was updated.");
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <Avatar src={photo} name={name} className="h-24 w-24" />
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" onChange={choose} hidden />
      <Button variant="outline" size="sm" disabled={disabled || busy} onClick={() => input.current?.click()}>
        <Camera className="h-4 w-4" aria-hidden="true" />
        {busy ? "Uploading..." : "Change photo"}
      </Button>
    </div>
  );
};
