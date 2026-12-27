import { Link } from "react-router-dom";

// Only people who have chosen a username have a page to link to.
export const AuthorName = ({ name, username }: { name: string; username?: string }) =>
  username ? (
    <Link to={`/u/${username}`} className="block truncate font-semibold hover:underline">
      {name}
    </Link>
  ) : (
    <p className="truncate font-semibold">{name}</p>
  );
