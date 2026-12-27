import { useState } from "react";
import { cn } from "@/lib/utils";

const FALLBACK = "/images/profile3.png";

export const Avatar = ({
  src,
  name,
  className,
}: {
  src?: string | null;
  name?: string | null;
  className?: string;
}) => {
  // Remembers which address failed, so a new photo is tried again.
  const [failed, setFailed] = useState<string | null>(null);

  return (
    <img
      src={!src || failed === src ? FALLBACK : src}
      alt={name ? `${name}'s photo` : ""}
      onError={() => setFailed(src ?? null)}
      // Google profile photos are often refused when a referrer is sent.
      referrerPolicy="no-referrer"
      loading="lazy"
      className={cn("h-10 w-10 shrink-0 rounded-full object-cover", className)}
    />
  );
};
