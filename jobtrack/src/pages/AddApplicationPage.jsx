import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageShell from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { STATUS_OPTIONS } from "@/lib/constants";
import { validateApplication } from "@/lib/validate";

const EMPTY_FORM = { companyName: "", roleTitle: "", jobLink: "", status: "Applied", notes: "" };

export default function AddApplicationPage({ onAddApplication }) {
  const navigate = useNavigate();
  const [values, setValues] = useState(EMPTY_FORM); // controlled inputs
  const [errors, setErrors] = useState({});

  // One handler for every field: the input's `name` matches a key in `values`
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined })); // clear that error while typing
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateApplication(values);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return; // stop: form is invalid

    onAddApplication({
      id: `app-${Date.now()}`,
      companyName: values.companyName.trim(),
      roleTitle: values.roleTitle.trim(),
      jobLink: values.jobLink.trim(),
      status: values.status,
      notes: values.notes.trim(),
      dateAdded: new Date().toISOString(),
    });
    navigate("/");
  };

  const errorText = (name) =>
    errors[name] ? <p className="text-sm text-destructive">{errors[name]}</p> : null;

  return (
    <PageShell title="Add Application" description="Log a new job application.">
      <Card className="mx-auto max-w-2xl">
        <CardHeader />
        <CardContent>
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="companyName">Company Name *</Label>
              <Input id="companyName" name="companyName" value={values.companyName} onChange={handleChange} placeholder="e.g. Acme Inc." />
              {errorText("companyName")}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="roleTitle">Role Title *</Label>
              <Input id="roleTitle" name="roleTitle" value={values.roleTitle} onChange={handleChange} placeholder="e.g. Frontend Developer" />
              {errorText("roleTitle")}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="jobLink">Job Link</Label>
              <Input id="jobLink" name="jobLink" value={values.jobLink} onChange={handleChange} placeholder="https://company.com/jobs/123" />
              {errorText("jobLink")}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="status">Status</Label>
              <Select id="status" name="status" value={values.status} onChange={handleChange}>
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="notes">Notes</Label>
              <Textarea id="notes" name="notes" value={values.notes} onChange={handleChange} placeholder="Interview dates, contacts, ideas..." />
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => navigate("/")}>Cancel</Button>
              <Button type="submit">Save Application</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </PageShell>
  );
}
