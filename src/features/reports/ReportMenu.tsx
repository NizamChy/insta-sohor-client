import { Ellipsis, Flag } from "lucide-react";
import { useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/features/auth/useAuth";
import type { TargetType } from "./api";
import { ReportDialog } from "./ReportDialog";

// The "⋯" button on a post, comment or profile that is not the viewer's own.
export const ReportMenu = ({ targetType, targetId }: { targetType: TargetType; targetId: string }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  const report = () => {
    if (!user) {
      navigate("/login", { state: location.pathname });
      return;
    }
    setOpen(true);
  };

  return (
    <>
      {/* Not modal: a modal menu closing under an opening dialog can leave the page unclickable. */}
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button ref={button} variant="ghost" size="icon" aria-label={`More options for this ${targetType}`}>
            <Ellipsis className="h-5 w-5" aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={report}>
            <Flag className="mr-2 h-4 w-4" aria-hidden="true" />
            Report {targetType}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ReportDialog
        targetType={targetType}
        targetId={targetId}
        open={open}
        onOpenChange={setOpen}
        returnFocusRef={button}
      />
    </>
  );
};
