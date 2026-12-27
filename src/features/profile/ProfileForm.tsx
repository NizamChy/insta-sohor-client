import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import type { Profile } from "./api";
import { useUpdateMe } from "./queries";
import { profileSchema, type ProfileValues } from "./schema";

export const ProfileForm = ({ profile, disabled }: { profile: Profile; disabled: boolean }) => {
  const update = useUpdateMe();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { username: profile.username ?? "", name: profile.name, bio: profile.bio },
  });

  const save = async (values: ProfileValues) => {
    try {
      await update.mutateAsync(values);
      toast.success("Profile saved.");
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
    <form onSubmit={handleSubmit(save)} noValidate className="grid gap-4 text-left">
      <Field label="Username" error={errors.username?.message} hint="Your page will be /u/username">
        {(field) => (
          <Input
            {...field}
            {...register("username")}
            maxLength={20}
            autoCapitalize="none"
            spellCheck={false}
          />
        )}
      </Field>
      <Field label="Name" error={errors.name?.message}>
        {(field) => <Input {...field} {...register("name")} maxLength={50} />}
      </Field>
      <Field label="Bio" error={errors.bio?.message} hint="Up to 160 characters">
        {(field) => <Textarea {...field} {...register("bio")} maxLength={160} rows={3} />}
      </Field>
      <Button
        type="submit"
        disabled={disabled || isSubmitting}
        className="w-full sm:w-40 sm:justify-self-end"
      >
        {isSubmitting ? "Saving..." : "Save profile"}
      </Button>
    </form>
  );
};
