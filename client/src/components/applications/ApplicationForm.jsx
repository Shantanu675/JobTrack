
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const initialForm = {
  company: "",
  position: "",
  location: "",
  jobType: "Full-time",
  status: "Applied",
  applicationDate: new Date().toISOString().split("T")[0],
  interviewDate: "",
  jobUrl: "",
  salary: "",
  priority: "Medium",
  nextFollowUp: "",
  notes: "",
};

const inputClass =
  "w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#111827] outline-none transition focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100";

export default function ApplicationForm({
  isOpen,
  onClose,
  onSubmit,
  application = null,
  submitting = false,
}) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (application) {
      setForm({
        company: application.company || "",
        position: application.position || "",
        location: application.location || "",
        jobType: application.jobType || "Full-time",
        status: application.status || "Applied",
        applicationDate: application.applicationDate
          ? new Date(application.applicationDate).toISOString().split("T")[0]
          : initialForm.applicationDate,
        interviewDate: application.interviewDate
          ? new Date(application.interviewDate).toISOString().split("T")[0]
          : "",
        jobUrl: application.jobUrl || "",
        salary: application.salary ?? "",
        priority: application.priority || "Medium",
        nextFollowUp: application.nextFollowUp
          ? new Date(application.nextFollowUp).toISOString().split("T")[0]
          : "",
        notes: application.notes || "",
      });
    } else {
      setForm(initialForm);
    }
    setError("");
  }, [application, isOpen]);

  if (!isOpen) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.company.trim() || !form.position.trim()) {
      setError("Company and position are required.");
      return;
    }

    if (form.salary !== "" && Number(form.salary) < 0) {
      setError("Salary cannot be negative.");
      return;
    }

    try {
      await onSubmit({
        ...form,
        company: form.company.trim(),
        position: form.position.trim(),
        salary: form.salary === "" ? undefined : Number(form.salary),
        nextFollowUp: form.nextFollowUp || undefined,
        interviewDate: form.interviewDate || undefined,
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save application. Please try again."
      );
    }
  };

  const field = (label, name, type = "text", required = false) => (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-[#374151]">
        {label}{required && <span className="text-red-500"> *</span>}
      </span>
      <input
        className={inputClass}
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        required={required}
      />
    </label>
  );

  const selectField = (label, name, options) => (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-[#374151]">
        {label}
      </span>
      <select
        className={inputClass}
        name={name}
        value={form[name]}
        onChange={handleChange}
      >
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </label>
  );

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-[#E2E8F0] bg-white px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-[#111827]">
              {application ? "Edit application" : "Add application"}
            </h2>
            <p className="mt-1 text-xs text-[#64748B]">
              Keep your job search details organized.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[#64748B] hover:bg-[#F1F5F9]"
            aria-label="Close form"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {field("Company", "company", "text", true)}
            {field("Position", "position", "text", true)}
            {field("Location", "location")}
            {selectField("Job type", "jobType", [
              "Full-time", "Internship", "Part-time", "Contract",
            ])}
            {selectField("Status", "status", [
              "Applied", "Online Assessment", "Interview", "Offer", "Rejected",
            ])}
            {selectField("Priority", "priority", ["Low", "Medium", "High"])}
            {field("Application date", "applicationDate", "date")}
            {field("Interview date (optional)", "interviewDate", "date")}
            {field("Next follow-up", "nextFollowUp", "date")}
            {field("Salary (optional)", "salary", "number")}
            {field("Job posting URL", "jobUrl", "url")}
          </div>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-[#374151]">
              Notes
            </span>
            <textarea
              className={`${inputClass} min-h-24 resize-y`}
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Add interview details, recruiter information, or other notes..."
            />
          </label>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 border-t border-[#E2E8F0] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm font-semibold text-[#64748B] hover:bg-[#F8FAFC]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Saving..." : application ? "Save changes" : "Add application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
