export const STORAGE_KEY = "jobtrack_applications_v1";
export const STATUS_OPTIONS = ["Applied", "Interview", "Offer", "Rejected"];

// Status-color helper. It is passed to <ApplicationCard> through props.
export function getStatusColor(status) {
  switch (status) {
    case "Applied":
      return "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-50";
    case "Interview":
      return "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-50";
    case "Offer":
      return "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-50";
    case "Rejected":
      return "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-50";
    default:
      return "bg-zinc-100 text-zinc-700 border-zinc-200";
  }
}

export function formatDate(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "Unknown date";
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

// Each user gets their own localStorage key, so accounts never share applications
export const getStorageKey = (uid) => `${STORAGE_KEY}:${uid}`;
