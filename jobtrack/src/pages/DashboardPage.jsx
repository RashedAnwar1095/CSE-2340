import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Filter, Plus, Search } from "lucide-react";
import PageShell from "@/components/PageShell";
import ApplicationCard from "@/components/ApplicationCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { STATUS_OPTIONS, getStatusColor } from "@/lib/constants";

export default function DashboardPage({ applications, statusFilter, onStatusFilterChange }) {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const countFor = (status) => applications.filter((app) => app.status === status).length;

  // Apply the status filter first, then the search text (company or role)
  const query = search.trim().toLowerCase();
  const visibleApplications = applications
    .filter((app) => statusFilter === "All" || app.status === statusFilter)
    .filter(
      (app) =>
        !query ||
        app.companyName.toLowerCase().includes(query) ||
        app.roleTitle.toLowerCase().includes(query)
    );

  return (
    <PageShell
      title="Dashboard"
      description="Track every application in one place."
      actions={
        <Button onClick={() => navigate("/new")}>
          <Plus className="h-4 w-4" /> New Application
        </Button>
      }
    >
      {/* Summary counts */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {STATUS_OPTIONS.map((status) => (
          <Card key={status} className="p-4">
            <p className="text-sm text-muted-foreground">{status}</p>
            <p className="mt-1 text-3xl font-bold">
              {countFor(status)}
            </p>
          </Card>
        ))}
      </div>

      {/* Search + filter */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label="Search applications"
            className="pl-9"
            placeholder="Search company or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          <label htmlFor="status-filter" className="text-sm font-semibold">Status:</label>
          <Select
            id="status-filter"
            className="w-40"
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
          >
            <option value="All">All ({applications.length})</option>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>{status} ({countFor(status)})</option>
            ))}
          </Select>
        </div>
      </div>

      <h2 className="mb-3 mt-6 text-lg font-semibold">Applications ({visibleApplications.length})</h2>

      {/* List */}
      <div className="space-y-3">
        {visibleApplications.length === 0 ? (
          <Card className="border-dashed p-10 text-center text-sm text-muted-foreground">
            No applications found. Try another filter or add a new one.
          </Card>
        ) : (
          visibleApplications.map((app) => (
            <ApplicationCard
              key={app.id}
              application={app}
              getStatusColor={getStatusColor}
              onSelect={(id) => navigate(`/application/${id}`)}
            />
          ))
        )}
      </div>
    </PageShell>
  );
}
