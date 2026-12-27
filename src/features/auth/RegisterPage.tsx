import { zodResolver } from "@hookform/resolvers/zod";
import { sendEmailVerification, updateProfile, type User } from "firebase/auth";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { authMessage } from "./authErrors";
import { AuthLayout } from "./AuthLayout";
import { GoogleButton } from "./GoogleButton";
import { registerSchema, type RegisterValues } from "./schema";
import { useAuth } from "./useAuth";

export default function RegisterPage() {
  const { createUser, refreshUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema), defaultValues: { userPhoto: "" } });

  const submit = handleSubmit(async ({ name, userPhoto, email, password }) => {
    let user: User;
    try {
      ({ user } = await createUser(email, password));
    } catch (error) {
      console.error(error);
      toast.error(authMessage(error));
      return;
    }

    try {
      await updateProfile(user, { displayName: name, photoURL: userPhoto || null });
      // A new token, so the server sees the name and photo.
      await user.getIdToken(true);
      await sendEmailVerification(user).catch((error) => console.error(error));
      toast.success("Account created. Check your email to verify it.");
    } catch (error) {
      console.error(error);
      toast.error("Account created, but your name could not be saved.");
    }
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
        <Field label="Photo link (optional)" error={errors.userPhoto?.message}>
          {(field) => <Input {...field} {...register("userPhoto")} type="url" placeholder="https://..." />}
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
