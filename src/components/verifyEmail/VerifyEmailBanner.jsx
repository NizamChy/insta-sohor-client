import { useContext, useEffect, useState } from "react";
import { sendEmailVerification } from "firebase/auth";
import { AuthContext } from "../../providers/AuthProvider";

// Only email and password accounts can be unverified; the server refuses their posts.
const VerifyEmailBanner = () => {
  const { user } = useContext(AuthContext);
  const [verified, setVerified] = useState(true);
  const [note, setNote] = useState("");

  useEffect(() => {
    setNote("");
    setVerified(user ? user.emailVerified : true);
    // The link may have been clicked after this login was saved.
    if (user && !user.emailVerified) {
      user.reload().then(() => setVerified(user.emailVerified)).catch(() => {});
    }
  }, [user]);

  if (verified) return null;

  const resend = () =>
    sendEmailVerification(user)
      .then(() => setNote("Sent. Check your inbox and spam folder."))
      .catch(() => setNote("Could not send it now. Please try again later."));

  return (
    <div role="alert" className="alert alert-warning mb-4 flex flex-wrap justify-center gap-2 text-sm">
      <span>Verify your email to post and comment.</span>
      <button type="button" onClick={resend} className="link font-semibold">
        Resend link
      </button>
      {note && <span>{note}</span>}
    </div>
  );
};

export default VerifyEmailBanner;
