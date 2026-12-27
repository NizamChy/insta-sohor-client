/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";

const FALLBACK = "/images/profile3.png";

const Avatar = ({ src, name = "", className = "h-10 w-10" }) => {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  return (
    <img
      src={!src || failed ? FALLBACK : src}
      alt={name ? `${name}'s photo` : ""}
      onError={() => setFailed(true)}
      // Google profile photos are often refused when a referrer is sent.
      referrerPolicy="no-referrer"
      loading="lazy"
      className={`shrink-0 rounded-full object-cover ${className}`}
    />
  );
};

export default Avatar;
