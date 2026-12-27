import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { CATEGORIES } from "./categories";
import { postSchema, type PostValues } from "./schema";

interface PostFormProps {
  initial?: PostValues;
  submitLabel: string;
  onSubmit: (values: PostValues) => Promise<unknown>;
}

// Used for a new post and for editing one.
export const PostForm = ({ initial, submitLabel, onSubmit }: PostFormProps) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PostValues>({
    resolver: zodResolver(postSchema),
    defaultValues: initial ?? { category: CATEGORIES[0] },
  });

  const image = useWatch({ control, name: "image" });
  const [broken, setBroken] = useState("");

  // An old post may carry a category that is no longer offered: keep it selectable.
  const categories =
    initial?.category && !CATEGORIES.includes(initial.category)
      ? [initial.category, ...CATEGORIES]
      : CATEGORIES;

  return (
    <Card className="p-4 md:p-6">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4 md:grid-cols-2">
        <Field label="Title" error={errors.title?.message} className="md:col-span-2">
          {(field) => (
            <Input {...field} {...register("title")} maxLength={200} placeholder="Give your post a title" />
          )}
        </Field>
        <Field label="Image link" error={errors.image?.message}>
          {(field) => (
            <Input {...field} {...register("image")} type="url" maxLength={2000} placeholder="https://..." />
          )}
        </Field>
        <Field label="Category" error={errors.category?.message}>
          {(field) => (
            <Select {...field} {...register("category")}>
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </Select>
          )}
        </Field>
        {image && broken !== image && (
          <img
            src={image}
            alt="Preview of the linked image"
            onError={() => setBroken(image)}
            className="max-h-64 w-full rounded-lg bg-muted object-contain md:col-span-2"
          />
        )}
        <Field label="Short summary" error={errors.descriptionSummary?.message} className="md:col-span-2">
          {(field) => (
            <Textarea
              {...field}
              {...register("descriptionSummary")}
              maxLength={1000}
              rows={2}
              placeholder="One or two lines shown on the card"
            />
          )}
        </Field>
        <Field label="Full description" error={errors.descriptionDetail?.message} className="md:col-span-2">
          {(field) => (
            <Textarea
              {...field}
              {...register("descriptionDetail")}
              maxLength={20000}
              rows={6}
              placeholder="Write the whole story"
            />
          )}
        </Field>
        <div className="flex justify-end md:col-span-2">
          <Button type="submit" disabled={isSubmitting} className="w-full sm:w-40">
            {isSubmitting ? "Saving..." : submitLabel}
          </Button>
        </div>
      </form>
    </Card>
  );
};
