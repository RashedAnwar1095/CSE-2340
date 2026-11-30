const daysAgo = (n) => new Date(Date.now() - n * 24 * 60 * 60 * 1000).toISOString();

// Shown the first time the app runs (when localStorage is empty)
export const SAMPLE_APPLICATIONS = [
  {
    id: "app-sample-1",
    companyName: "Vercel",
    roleTitle: "Frontend Software Engineer",
    jobLink: "https://vercel.com/careers",
    status: "Interview",
    notes: "Recruiter screen done. Technical round next Tuesday at 2:00 PM.",
    dateAdded: daysAgo(5),
  },
  {
    id: "app-sample-2",
    companyName: "Linear",
    roleTitle: "Product Engineer",
    jobLink: "https://linear.app/careers",
    status: "Applied",
    notes: "Submitted portfolio and GitHub profile.",
    dateAdded: daysAgo(2),
  },
  {
    id: "app-sample-3",
    companyName: "Stripe",
    roleTitle: "Full Stack Engineer, Dashboard",
    jobLink: "https://stripe.com/jobs",
    status: "Offer",
    notes: "Verbal offer received. Waiting for the written compensation breakdown.",
    dateAdded: daysAgo(12),
  },
];
