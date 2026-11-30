import { Building2, Calendar, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/constants";

// Props:
//   application    -> the job data to show
//   getStatusColor -> helper function that returns badge classes for a status
//   onSelect       -> called with the application id when the card is clicked
export default function ApplicationCard({ application, getStatusColor, onSelect }) {
  return (
    <Card
      onClick={() => onSelect(application.id)}
      className="flex cursor-pointer items-center justify-between gap-4 p-4 transition-shadow hover:shadow-md"
    >
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="truncate font-semibold">{application.roleTitle}</h3>
          <Badge className={getStatusColor(application.status)}>{application.status}</Badge>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Building2 className="h-4 w-4" />
            {application.companyName}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            {formatDate(application.dateAdded)}
          </span>
        </div>
      </div>
      <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" />
    </Card>
  );
}
