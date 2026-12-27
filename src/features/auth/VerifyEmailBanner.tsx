import { sendEmailVerification, type User } from "firebase/auth";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "./useAuth";

const Banner = ({ user }: { user: User }) => {
  const [verified, setVerified] = useState(user.emailVerified);
  const [note, setNote] = useState("");

  // The link may have been clicked after this login was saved.
  useEffect(() => {
    if (!user.emailVerified) {
      user
        .reload()
        .then(() => setVerified(user.emailVerified))
        .catch(() => {});
    }
  }, [user]);

  if (verified) return null;

  const resend = () =>
    sendEmailVerification(user)
      .then(() => setNote("Sent. Check your inbox and spam folder."))
      .catch(() => setNote("Could not send it now. Please try again later."));

  return (
    <div
      role="alert"
      className="mb-4 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-center text-sm text-amber-900"
    >
      <span>Verify your email to post and comment.</span>
      <Button variant="link" onClick={resend} className="h-auto px-0 text-amber-900 underline">
        Resend link
      </Button>
      {note && <span>{note}</span>}
    </div>
  );
};

// Only email and password accounts can be unverified; the server refuses their posts.
export const VerifyEmailBanner = () => {
  const { user } = useAuth();
  // Keyed, so another account starts with its own state.
  return user ? <Banner key={user.uid} user={user} /> : null;
};
