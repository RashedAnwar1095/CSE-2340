import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Trash2 } from "lucide-react";
import PageShell from "@/components/PageShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { STATUS_OPTIONS, formatDate, getStatusColor } from "@/lib/constants";

export default function ApplicationDetailsPage({ applications, onUpdateStatus, onDeleteApplication }) {
  const { id } = useParams(); // the :id from /application/:id
  const navigate = useNavigate();
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const application = applications.find((app) => app.id === id);

  if (!application) {
    return (
      <PageShell title="Application not found">
        <Button asChild variant="outline">
          <Link to="/"><ArrowLeft className="h-4 w-4" /> Back to Dashboard</Link>
        </Button>
      </PageShell>
    );
  }

  const handleDelete = () => {
    onDeleteApplication(application.id);
    navigate("/");
  };

  return (
    <PageShell
      title="Application Details"
      actions={
        <Button asChild variant="outline">
          <Link to="/"><ArrowLeft className="h-4 w-4" /> Back</Link>
        </Button>
      }
    >
      <div className="mx-auto max-w-3xl space-y-5">
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="text-2xl">{application.roleTitle}</CardTitle>
              <Badge className={getStatusColor(application.status)}>{application.status}</Badge>
            </div>
            <CardDescription>
              {application.companyName} · Added {formatDate(application.dateAdded)}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="status">Update Status</Label>
              <Select id="status" value={application.status} onChange={(e) => onUpdateStatus(application.id, e.target.value)}>
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label>Job Link</Label>
              {application.jobLink ? (
                <a href={application.jobLink} target="_blank" rel="noopener noreferrer" className="block truncate text-sm text-blue-600 underline">
                  {application.jobLink}
                </a>
              ) : (
                <p className="text-sm text-muted-foreground">No link provided.</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label>Notes</Label>
              <p className="whitespace-pre-wrap rounded-md border bg-muted/50 p-3 text-sm">
                {application.notes || "No notes added."}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-destructive/30">
          <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-sm font-semibold">Delete application</h3>
              <p className="text-xs text-muted-foreground">This cannot be undone.</p>
            </div>
            {confirmingDelete ? (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setConfirmingDelete(false)}>Cancel</Button>
                <Button variant="destructive" size="sm" onClick={handleDelete}>
                  <Trash2 className="h-4 w-4" /> Confirm Delete
                </Button>
              </div>
            ) : (
              <Button variant="outline" size="sm" onClick={() => setConfirmingDelete(true)}>
                <Trash2 className="h-4 w-4" /> Delete
              </Button>
            )}
          </div>
        </Card>
      </div>
    </PageShell>
  );
}
