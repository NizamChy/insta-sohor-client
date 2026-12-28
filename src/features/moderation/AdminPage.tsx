import { Link } from "react-router-dom";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState, LoadError, Spinner } from "@/components/ui/states";
import { useMe } from "@/features/profile/queries";
import type { ReportGroup } from "./api";
import { useDeleteReportedContent, useDismissReports, useReports } from "./queries";

const Preview = ({ group }: { group: ReportGroup }) => {
  if (!group.preview)
    return <p className="text-muted-foreground">This {group.targetType} no longer exists.</p>;

  const author = group.targetType === "user" ? group.preview : group.preview.author;
  return (
    <div>
      <div className="flex items-center gap-3">
        <Avatar src={author.photo} name={author.name} />
        <div className="min-w-0">
          <p className="truncate font-semibold">{author.name}</p>
          {author.username && <p className="truncate text-sm text-muted-foreground">@{author.username}</p>}
        </div>
      </div>
      {group.targetType !== "user" && (
        <p className="mt-2 whitespace-pre-line break-words">
          {group.targetType === "post" ? group.preview.text : group.preview.comment}
        </p>
      )}
      {group.targetType === "post" && group.preview.image && (
        <img
          loading="lazy"
          src={group.preview.image}
          alt=""
          className="mt-2 max-h-80 w-full bg-muted object-contain"
        />
      )}
    </div>
  );
};

const ReportCard = ({ group }: { group: ReportGroup }) => {
  const dismiss = useDismissReports();
  const remove = useDeleteReportedContent();
  const busy = dismiss.isPending || remove.isPending;

  return (
    <Card className="p-4">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
        <h2 className="mr-auto font-bold">
          Reported {group.targetType} · {group.count} {group.count === 1 ? "report" : "reports"}
        </h2>
        {group.reasons.map((reason) => (
          <span key={reason} className="rounded-full bg-muted px-2 py-0.5 capitalize">
            {reason}
          </span>
        ))}
      </div>

      <Preview group={group} />

      {group.targetType === "user" && group.preview && (
        <p className="mt-3 text-sm text-muted-foreground">
          {group.targetId ? (
            <Link to={`/u/${group.targetId}`} className="font-semibold underline">
              View profile
            </Link>
          ) : (
            "This person has no profile page yet."
          )}{" "}
          Profiles can&apos;t be deleted; banning comes later.
        </p>
      )}

      <div className="mt-4 flex justify-end gap-2 border-t pt-3">
        <Button variant="outline" size="sm" disabled={busy} onClick={() => dismiss.mutate(group.reportIds)}>
          Dismiss
        </Button>
        {group.targetType !== "user" && group.preview && (
          <ConfirmDialog
            title={`Delete this ${group.targetType}?`}
            confirmLabel="Yes, delete it"
            onConfirm={() => remove.mutate({ targetType: group.targetType, targetId: group.targetId })}
            trigger={
              <Button variant="destructive" size="sm" disabled={busy}>
                Delete content
              </Button>
            }
          />
        )}
      </div>
    </Card>
  );
};

// Only hides the page; the server refuses anyone who is not an admin.
export default function AdminPage() {
  const me = useMe();
  const isAdmin = Boolean(me.data?.isAdmin);
  const { data, isError, refetch } = useReports(isAdmin);

  if (!me.data) {
    return me.isError ? (
      <LoadError title="Your account could not be loaded." onRetry={() => me.refetch()} />
    ) : (
      <Spinner />
    );
  }
  if (!isAdmin) {
    return (
      <EmptyState title="You are not allowed to see this page">
        <Button asChild size="sm">
          <Link to="/">Back to home</Link>
        </Button>
      </EmptyState>
    );
  }

  return (
    <div>
      <h1 className="page-title">Reports</h1>

      {!data && !isError && <Spinner label="Loading reports" />}
      {!data && isError && <LoadError title="The reports could not be loaded." onRetry={() => refetch()} />}
      {data?.targets.length === 0 && <EmptyState title="No open reports" />}

      <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
        {data?.targets.map((group) => (
          <ReportCard key={group.reportIds[0]} group={group} />
        ))}
      </div>
    </div>
  );
}
