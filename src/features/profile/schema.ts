import { z } from "zod";

// The server checks the same rules; these only answer sooner.
export const profileSchema = z.object({
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9_]{3,20}$/, "Use 3 to 20 letters, numbers or _"),
  name: z.string().trim().min(1, "Type your name.").max(50, "Use 50 characters or fewer."),
  bio: z.string().trim().max(160, "Use 160 characters or fewer."),
});

export type ProfileValues = z.infer<typeof profileSchema>;
