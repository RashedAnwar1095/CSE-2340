// Form validation lives in one small, easy-to-test function.
// Edge cases handled: whitespace-only text, bare "https://", links with spaces.
export function validateApplication(values) {
  const errors = {};

  if (!values.companyName.trim()) {
    errors.companyName = "Company name is required.";
  }
  if (!values.roleTitle.trim()) {
    errors.roleTitle = "Role title is required.";
  }

  const link = values.jobLink.trim();
  if (link && !/^https?:\/\/\S+$/i.test(link)) {
    errors.jobLink = "Job link must start with http:// or https://";
  }

  return errors; // empty object = valid
}
