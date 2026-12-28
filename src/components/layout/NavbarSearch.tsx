import { UserSearch } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";
import { useUserSearch } from "@/features/search/queries";
import { useDebounced } from "@/lib/useDebounced";
import { cn } from "@/lib/utils";

// Finds people, not posts. A small screen shows an icon that opens the box under the bar.
export const NavbarSearch = ({ className }: { className?: string }) => {
  const [term, setTerm] = useState("");
  const [open, setOpen] = useState(false);
  // Wait until typing pauses.
  const debounced = useDebounced(term.trim(), 300);
  const { data, error, isFetching, isPlaceholderData } = useUserSearch(debounced);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);

  // The query keeps the last answer around, so it must not be shown for text too short to search.
  const idle = debounced.length < 2 || term.trim().length < 2;

  useEffect(() => {
    if (!open) return;
    // The box was hidden on a small screen until now.
    input.current?.focus();
    const closeOutside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !open) return;
    // Otherwise the browser also empties a search box.
    event.preventDefault();
    // Focus moves before closing: focusing the box opens the list, so the close must come last.
    // The icon only exists on a small screen.
    if (toggle.current?.offsetParent) toggle.current.focus();
    else input.current?.focus();
    setOpen(false);
  };

  const select = () => {
    setOpen(false);
    setTerm("");
    input.current?.blur();
  };

  const note = (text: string) => <p className="px-3 py-2 text-sm text-muted-foreground">{text}</p>;

  const results = () => {
    if (idle) return note("Type at least 2 characters");
    if (error) return note(error.message);
    // An answer to the previous text is not an answer to this one.
    if (!data || isFetching || isPlaceholderData) return note("Searching...");
    if (data.users.length === 0) return note("No people found");
    return (
      <ul>
        {data.users.map(({ username, name, photo }) => (
          <li key={username}>
            <Link
              to={`/u/${username}`}
              onClick={select}
              className="flex items-center gap-3 px-3 py-2 hover:bg-muted"
            >
              <Avatar src={photo} name={name} />
              <span className="min-w-0">
                <span className="block truncate font-semibold">{name}</span>
                <span className="block truncate text-sm text-muted-foreground">@{username}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div
      ref={root}
      className={cn("lg:relative", className)}
      onKeyDown={onKeyDown}
      // Tabbing away closes the list too.
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Button
        ref={toggle}
        variant="ghost"
        size="icon"
        className="lg:hidden"
        aria-label="Search people"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <UserSearch className="h-6 w-6" aria-hidden="true" />
      </Button>

      <div
        className={cn(
          "absolute inset-x-0 top-full border-b bg-card p-2 lg:static lg:block lg:border-0 lg:p-0",
          !open && "hidden",
        )}
      >
        <Input
          ref={input}
          type="search"
          value={term}
          onChange={(event) => {
            setTerm(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          // The box can still have the focus after Escape.
          onClick={() => setOpen(true)}
          aria-label="Find people"
          placeholder="Find people"
          autoComplete="off"
          className="lg:h-10 lg:w-64"
        />
        {open && (
          <div
            role="status"
            className="mt-2 max-h-[60vh] overflow-y-auto rounded-lg border bg-card lg:absolute lg:right-0 lg:top-full lg:w-80 lg:shadow-lg"
          >
            {results()}
          </div>
        )}
      </div>
    </div>
  );
};
