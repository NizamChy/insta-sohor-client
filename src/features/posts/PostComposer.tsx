import { ImagePlus, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/field";
import { compressImage } from "@/lib/compressImage";
import { uploadPostPhoto, type PostValues } from "./api";

interface Props {
  initial?: PostValues;
  submitLabel: string;
  disabled?: boolean;
  onSubmit: (values: PostValues) => Promise<unknown>;
}

// Used for a new post and for editing one.
export const PostComposer = ({ initial, submitLabel, disabled, onSubmit }: Props) => {
  const [text, setText] = useState(initial?.text ?? "");
  const [image, setImage] = useState(initial?.image ?? "");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const local = useMemo(() => (file ? URL.createObjectURL(file) : ""), [file]);
  useEffect(() => () => URL.revokeObjectURL(local), [local]);
  const preview = local || image;

  const choose = (event: ChangeEvent<HTMLInputElement>) => {
    const chosen = event.target.files?.[0];
    // Cleared, so picking the same file again still counts as a change.
    event.target.value = "";
    if (chosen) setFile(chosen);
  };

  const removePhoto = () => {
    setFile(null);
    setImage("");
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!text.trim() && !preview) {
      toast.error("Write something or add a photo.");
      return;
    }
    setBusy(true);
    try {
      let url = image;
      if (file) {
        url = await uploadPostPhoto(await compressImage(file, 1600));
        // Kept, so a failed save does not upload the same photo again.
        setImage(url);
        setFile(null);
      }
      await onSubmit({ text: text.trim(), image: url });
      if (!initial) {
        setText("");
        setImage("");
      }
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="p-4">
      <form onSubmit={submit} className="space-y-3">
        <Textarea
          rows={3}
          maxLength={5000}
          value={text}
          onChange={(event) => setText(event.target.value)}
          aria-label="Post text"
          placeholder="What's on your mind?"
          disabled={disabled}
        />
        {preview && (
          <div className="relative">
            <img
              src={preview}
              alt="Chosen photo"
              className="max-h-80 w-full rounded-lg bg-muted object-contain"
            />
            <Button
              variant="outline"
              size="icon"
              className="absolute right-2 top-2"
              aria-label="Remove photo"
              onClick={removePhoto}
              disabled={busy}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        )}
        <div className="flex items-center justify-between gap-3">
          <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" onChange={choose} hidden />
          <Button
            variant="outline"
            size="sm"
            onClick={() => input.current?.click()}
            disabled={disabled || busy}
          >
            <ImagePlus className="h-4 w-4" aria-hidden="true" /> Photo
          </Button>
          <Button type="submit" size="sm" className="w-28" disabled={disabled || busy}>
            {busy ? "Saving..." : submitLabel}
          </Button>
        </div>
      </form>
    </Card>
  );
};
