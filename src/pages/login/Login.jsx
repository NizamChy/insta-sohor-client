import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { getAuth, sendPasswordResetEmail } from "firebase/auth";
import { AuthContext } from "../../providers/AuthProvider";
import app from "../../firebase/firebase.config";
import { authMessage } from "../../firebase/authErrors";
import AuthLayout from "../../components/auth/AuthLayout";
import GoogleButton from "../../components/auth/GoogleButton";
import Input from "../../components/auth/Input";

const Login = () => {
  const { signIn } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  const handleSignin = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    signIn(form.get("email"), form.get("password"))
      .then(() => {
        toast.success("Sign-in successful");
        navigate(location.state || "/");
      })
      .catch((error) => {
        console.error(error);
        toast.error(authMessage(error));
        setBusy(false);
      });
  };

  const handleReset = (event) => {
    const email = event.currentTarget.form.elements.email.value;
    if (!email) {
      toast.error("Type your email first.");
      return;
    }
    sendPasswordResetEmail(getAuth(app), email)
      .then(() => toast.success("If that account exists, a reset link is on its way."))
      .catch(() => toast.error("Could not send the reset email."));
  };

  return (
    <AuthLayout title="Log in">
      <form onSubmit={handleSignin} className="flex flex-col gap-4">
        <Input label="Email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
        <Input label="Password" name="password" type="password" autoComplete="current-password" required placeholder="Your password" />
        <button type="button" onClick={handleReset} className="link link-hover -mt-2 self-start text-sm">
          Forgot password?
        </button>
        <button type="submit" disabled={busy} className="btn btn-brand">
          {busy ? "Logging in..." : "Log in"}
        </button>
        <GoogleButton />
      </form>
      <p className="mt-4 text-center text-sm">
        Don&apos;t have an account?{" "}
        <Link to="/register" state={location.state} className="link font-semibold text-pink-700">Register</Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
