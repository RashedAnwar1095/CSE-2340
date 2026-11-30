import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import DashboardPage from "@/pages/DashboardPage";
import AddApplicationPage from "@/pages/AddApplicationPage";
import ApplicationDetailsPage from "@/pages/ApplicationDetailsPage";
import { SAMPLE_APPLICATIONS } from "@/data/sampleApplications";
import { useAuth } from "@/context/AuthContext";
import { getStorageKey } from "@/lib/constants";

// Load this user's saved applications (falls back to sample data for a new account)
function loadApplications(storageKey) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(saved) ? saved : SAMPLE_APPLICATIONS;
  } catch {
    return SAMPLE_APPLICATIONS;
  }
}

// Only rendered for signed-in users (see ProtectedRoute in App.jsx).
// Holds the applications state, so each login starts from that user's own data.
export default function ApplicationsRoutes() {
  const { user } = useAuth();
  const storageKey = getStorageKey(user.uid);

  const [applications, setApplications] = useState(() => loadApplications(storageKey));
  const [statusFilter, setStatusFilter] = useState("All");

  // Save to localStorage whenever applications change
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(applications));
    } catch (error) {
      console.error("Could not save applications:", error);
    }
  }, [applications, storageKey]);

  // Show the number of active (not Rejected) applications in the tab title
  useEffect(() => {
    const active = applications.filter((app) => app.status !== "Rejected").length;
    document.title = `JobTrack (${active} Active)`;
    return () => {
      document.title = "JobTrack"; // reset when the user logs out
    };
  }, [applications]);

  const addApplication = (app) => setApplications((prev) => [app, ...prev]);
  const updateStatus = (id, status) =>
    setApplications((prev) => prev.map((app) => (app.id === id ? { ...app, status } : app)));
  const deleteApplication = (id) => setApplications((prev) => prev.filter((app) => app.id !== id));

  return (
    <Routes>
      <Route
        path="/"
        element={
          <DashboardPage
            applications={applications}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
          />
        }
      />
      <Route path="/new" element={<AddApplicationPage onAddApplication={addApplication} />} />
      <Route
        path="/application/:id"
        element={
          <ApplicationDetailsPage
            applications={applications}
            onUpdateStatus={updateStatus}
            onDeleteApplication={deleteApplication}
          />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
