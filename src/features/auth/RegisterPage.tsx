import { zodResolver } from "@hookform/resolvers/zod";
import { sendEmailVerification, updateProfile, type User } from "firebase/auth";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { saveBasics, uploadAvatar } from "@/features/profile/api";
import { compressImage } from "@/lib/compressImage";
import { queryClient } from "@/lib/queryClient";
import { authMessage } from "./authErrors";
import { AuthLayout } from "./AuthLayout";
import { GoogleButton } from "./GoogleButton";
import { registerSchema, type RegisterValues } from "./schema";
import { useAuth } from "./useAuth";

export default function RegisterPage() {
  const { createUser, refreshUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [photo, setPhoto] = useState<File | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });

  const submit = handleSubmit(async ({ name, email, password }) => {
    let user: User;
    try {
      ({ user } = await createUser(email, password));
    } catch (error) {
      console.error(error);
      toast.error(authMessage(error));
      return;
    }

    try {
      await updateProfile(user, { displayName: name });
      // A new token, so the server sees the name.
      await user.getIdToken(true);
      await sendEmailVerification(user).catch((error) => console.error(error));
      await saveBasics({ name });
      toast.success("Account created. Check your email to verify it.");
    } catch (error) {
      console.error(error);
      toast.error("Account created, but your name could not be saved.");
    }
    if (photo) {
      try {
        const { photo: photoURL } = await uploadAvatar(await compressImage(photo));
        await updateProfile(user, { photoURL });
      } catch (error) {
        console.error(error);
        toast.error("Your photo could not be uploaded. You can add it from your profile.");
      }
    }
    queryClient.invalidateQueries({ queryKey: ["private", "me"] });
    refreshUser();
    navigate(location.state || "/");
  });

  return (
    <AuthLayout title="Create an account">
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <Field label="Name" error={errors.name?.message}>
          {(field) => (
            <Input
              {...field}
              {...register("name")}
              autoComplete="name"
              maxLength={60}
              placeholder="Your name"
            />
          )}
        </Field>
        <Field label="Profile photo (optional)">
          {(field) => (
            <Input
              {...field}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(event) => setPhoto(event.target.files?.[0] ?? null)}
              className="py-2 text-sm"
            />
          )}
        </Field>
        <Field label="Email" error={errors.email?.message}>
          {(field) => (
            <Input
              {...field}
              {...register("email")}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
            />
          )}
        </Field>
        <Field
          label="Password"
          error={errors.password?.message}
          hint="At least 6 characters, with a capital letter and a symbol."
        >
          {(field) => (
            <Input
              {...field}
              {...register("password")}
              type="password"
              autoComplete="new-password"
              placeholder="Choose a password"
            />
          )}
        </Field>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Register"}
        </Button>
        <GoogleButton />
      </form>
      <p className="mt-4 text-center text-sm">
        Already have an account?{" "}
        <Link to="/login" state={location.state} className="font-semibold text-primary underline">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
