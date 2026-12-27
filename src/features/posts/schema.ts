import { z } from "zod";

// The limits match the server's.
const text = (label: string, max: number) =>
  z.string().trim().min(1, `Write the ${label}.`).max(max, `Use ${max} characters or fewer.`);

export const postSchema = z.object({
  title: text("title", 200),
  image: text("image link", 2000).pipe(z.url("Use a full link, starting with https://")),
  category: text("category", 100),
  descriptionSummary: text("summary", 1000),
  descriptionDetail: text("description", 20000),
});

export type PostValues = z.infer<typeof postSchema>;
