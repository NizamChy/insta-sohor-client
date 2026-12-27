import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { sendEmailVerification, updateProfile } from "firebase/auth";
import { AuthContext } from "../../providers/AuthProvider";
import { authMessage } from "../../firebase/authErrors";
import AuthLayout from "../../components/auth/AuthLayout";
import GoogleButton from "../../components/auth/GoogleButton";
import Input from "../../components/auth/Input";

const passwordProblem = (password) => {
  if (password.length < 6) return "Password must be at least 6 characters long.";
  if (!/[A-Z]/.test(password)) return "Password must contain at least one capital letter.";
  if (!/[!@#$%^&*()_+{}[\]:;<>,.?~\\/-]/.test(password)) return "Password must contain at least one special character.";
  return "";
};

const Register = () => {
  const { createUser, refreshUser } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    const { name, userPhoto, email, password } = Object.fromEntries(new FormData(e.currentTarget));

    const problem = passwordProblem(password);
    if (problem) {
      toast.error(problem);
      return;
    }

    setBusy(true);
    let user;
    try {
      ({ user } = await createUser(email, password));
    } catch (error) {
      console.error(error);
      toast.error(authMessage(error));
      setBusy(false);
      return;
    }

    try {
      await updateProfile(user, { displayName: name.trim(), photoURL: userPhoto || null });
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
  };

  return (
    <AuthLayout title="Create an account">
      <form onSubmit={handleSignUp} className="flex flex-col gap-4">
        <Input label="Name" name="name" autoComplete="name" required maxLength={60} placeholder="Your name" />
        <Input label="Photo link (optional)" name="userPhoto" type="url" placeholder="https://..." />
        <Input label="Email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
        <Input label="Password" name="password" type="password" autoComplete="new-password" required placeholder="Choose a password" hint="At least 6 characters, with a capital letter and a symbol." />
        <button type="submit" disabled={busy} className="btn btn-brand">
          {busy ? "Creating account..." : "Register"}
        </button>
        <GoogleButton />
      </form>
      <p className="mt-4 text-center text-sm">
        Already have an account?{" "}
        <Link to="/login" state={location.state} className="link font-semibold text-pink-700">Log in</Link>
      </p>
    </AuthLayout>
  );
};

export default Register;
