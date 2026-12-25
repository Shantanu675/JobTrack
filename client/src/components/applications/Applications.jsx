
import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  RefreshCw,
  Pencil,
  Trash2,
  BriefcaseBusiness,
  ExternalLink,
  Download,
} from "lucide-react";
import toast from "react-hot-toast";

import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
  exportApplications,
} from "../../services/applicationService";

import ApplicationForm from "./ApplicationForm";

const statusStyles = {
  Applied: "bg-blue-50 text-blue-700",
  "Online Assessment": "bg-amber-50 text-amber-700",
  Interview: "bg-violet-50 text-violet-700",
  Offer: "bg-emerald-50 text-emerald-700",
  Rejected: "bg-red-50 text-red-700",
};

export default function Applications() {
  const location = useLocation();
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const loadApplications = useCallback(async () => {
    try {
      setLoading(true);

      const params = {};
      if (search.trim()) params.search = search.trim();
      if (status) params.status = status;
      if (priority) params.priority = priority;

      const data = await getApplications(params);

      setApplications(
        Array.isArray(data) ? data : data.applications || []
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load applications."
      );
    } finally {
      setLoading(false);
    }
  }, [search, status, priority]);

  useEffect(() => {
    const timer = setTimeout(loadApplications, 300);
    return () => clearTimeout(timer);
  }, [loadApplications]);

  // Open an application directly when navigating from Reminders
  useEffect(() => {
    const applicationId = location.state?.editApplicationId;

    if (loading || !applicationId) return;

    const application = applications.find(
      (item) => item._id === applicationId
    );

    if (application) {
      setSelectedApplication(application);
      setModalOpen(true);
    } else {
      toast.error("The requested application could not be found.");
    }

    // Clear navigation state to prevent reopening the modal
    navigate(location.pathname, {
      replace: true,
      state: null,
    });
  }, [loading, applications, location.state, location.pathname, navigate]);

  const handleSave = async (formData) => {
    try {
      setSubmitting(true);

      if (selectedApplication) {
        await updateApplication(selectedApplication._id, formData);
        toast.success("Application updated successfully.");
      } else {
        await createApplication(formData);
        toast.success("Application added successfully.");
      }

      setModalOpen(false);
      setSelectedApplication(null);

      await loadApplications();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to save application."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (application) => {
    setSelectedApplication(application);
    setModalOpen(true);
  };

  const handleAdd = () => {
    setSelectedApplication(null);
    setModalOpen(true);
  };

  const handleExport = async () => {
    try {
      await exportApplications();
      toast.success("Applications exported successfully.");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to export applications."
      );
    }
  };

  const handleDelete = async (application) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the application at ${application.company}?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(application._id);

      await deleteApplication(application._id);

      toast.success("Application deleted.");
      await loadApplications();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to delete application."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#111827]">
            All applications
          </h2>

          <p className="mt-1 text-sm text-[#64748B]">
            {applications.length} application
            {applications.length !== 1 ? "s" : ""} found
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExport}
            disabled={applications.length === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#475569] transition hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download size={17} />
            Export CSV
          </button>

          <button
            onClick={handleAdd}
            className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#4338CA]"
          >
            <Plus size={18} />
            Add application
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
          />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search company or position..."
            className="w-full rounded-xl border border-[#E2E8F0] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5 text-sm text-[#64748B] outline-none focus:border-[#4F46E5]"
        >
          <option value="">All statuses</option>
          <option>Applied</option>
          <option>Online Assessment</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
          className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5 text-sm text-[#64748B] outline-none focus:border-[#4F46E5]"
        >
          <option value="">All priorities</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>

      {/* Applications Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
        {loading ? (
          <div className="flex min-h-64 items-center justify-center gap-3 text-sm text-[#64748B]">
            <RefreshCw size={18} className="animate-spin" />
            Loading applications...
          </div>
        ) : applications.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <BriefcaseBusiness
              size={36}
              className="mx-auto text-[#CBD5E1]"
            />

            <h3 className="mt-4 font-semibold text-[#111827]">
              No applications found
            </h3>

            <p className="mt-2 text-sm text-[#64748B]">
              Add your first application or change your search filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-[#F8FAFC] text-xs uppercase tracking-wide text-[#64748B]">
                <tr>
                  <th className="px-5 py-4 font-semibold">
                    Company / Position
                  </th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 font-semibold">Priority</th>
                  <th className="px-5 py-4 font-semibold">Applied date</th>
                  <th className="px-5 py-4 font-semibold">Job link</th>
                  <th className="px-5 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E2E8F0]">
                {applications.map((application) => (
                  <tr
                    key={application._id}
                    className="hover:bg-[#FAFBFF]"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#111827]">
                        {application.company}
                      </p>

                      <p className="mt-1 text-xs text-[#64748B]">
                        {application.position}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium ${
                          statusStyles[application.status] ||
                          "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {application.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-[#64748B]">
                      {application.priority}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-[#64748B]">
                      {application.applicationDate
                        ? new Date(
                            application.applicationDate
                          ).toLocaleDateString()
                        : "—"}
                    </td>

                    <td className="px-5 py-4">
                      {application.jobUrl ? (
                        <a
                          href={application.jobUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#4F46E5] hover:underline"
                        >
                          View <ExternalLink size={13} />
                        </a>
                      ) : (
                        <span className="text-[#94A3B8]">—</span>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleEdit(application)}
                          aria-label="Edit application"
                          className="rounded-lg p-2 text-[#64748B] hover:bg-indigo-50 hover:text-[#4F46E5]"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          onClick={() => handleDelete(application)}
                          disabled={deletingId === application._id}
                          aria-label="Delete application"
                          className="rounded-lg p-2 text-[#64748B] hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      <ApplicationForm
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedApplication(null);
        }}
        onSubmit={handleSave}
        application={selectedApplication}
        submitting={submitting}
      />
    </div>
  );
}
