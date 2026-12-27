import { Link } from "react-router-dom";

const Logo = () => (
  <Link to="/" className="shrink-0">
    <img className="h-10 w-auto md:h-12" src="/images/Logo.png" alt="Insta Sohor home" />
  </Link>
);

export default Logo;
