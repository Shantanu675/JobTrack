
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  AlertTriangle,
  Clock,
  CalendarDays,
  RefreshCw,
  Building2,
  Pencil,
  CheckCircle2,
} from "lucide-react";
import { format } from "date-fns";
import { getReminders } from "../../services/dashboardService";

const Reminders = () => {
  const navigate = useNavigate();

  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadReminders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getReminders();
      setReminders(response.reminders || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load reminders."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReminders();
  }, []);

  // Reminder summary counts
  const overdueCount = reminders.filter(
    (item) => item.type === "follow-up" && item.overdue
  ).length;

  const staleCount = reminders.filter(
    (item) => item.type === "stale"
  ).length;

  const interviewCount = reminders.filter(
    (item) => item.type === "interview"
  ).length;

  const priorityStyles = {
    High: "bg-red-50 text-red-600",
    Medium: "bg-amber-50 text-amber-600",
    Low: "bg-emerald-50 text-emerald-600",
  };

  const handleEdit = (applicationId) => {
    navigate("/applications", {
      state: { editApplicationId: applicationId },
    });
  };

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return format(parsedDate, "dd MMM yyyy");
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Reminders
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Stay on top of interviews, follow-ups and application updates.
          </p>
        </div>

        <button
          onClick={loadReminders}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Total Reminders */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total reminders</p>
            <Bell size={20} className="text-indigo-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-gray-900">
            {reminders.length}
          </p>
        </div>

        {/* Overdue Follow-ups */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Overdue follow-ups</p>
            <AlertTriangle size={20} className="text-red-500" />
          </div>
          <p className="mt-3 text-3xl font-bold text-gray-900">
            {overdueCount}
          </p>
        </div>

        {/* Needs Attention */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Needs attention</p>
            <Clock size={20} className="text-amber-500" />
          </div>
          <p className="mt-3 text-3xl font-bold text-gray-900">
            {staleCount}
          </p>
        </div>

        {/* Upcoming Interviews */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Upcoming interviews</p>
            <CalendarDays size={20} className="text-purple-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-gray-900">
            {interviewCount}
          </p>
        </div>
      </div>

      {/* Loading / Error / Empty State */}
      {loading ? (
        <div className="rounded-xl border border-gray-200 bg-white p-12 text-center text-gray-500">
          <RefreshCw size={20} className="mx-auto mb-3 animate-spin" />
          Loading reminders...
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-600">
          {error}
          <button
            onClick={loadReminders}
            className="ml-2 font-semibold underline"
          >
            Try again
          </button>
        </div>
      ) : reminders.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
          <CheckCircle2
            className="mx-auto text-emerald-500"
            size={40}
          />
          <h3 className="mt-4 text-lg font-semibold text-gray-900">
            You're all caught up!
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            No pending reminders. We'll let you know when an application
            needs your attention.
          </p>
        </div>
      ) : (
        /* Reminder List */
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-5 py-4">
            <h2 className="font-semibold text-gray-900">
              Applications needing attention
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Keep track of upcoming interviews and follow-ups.
            </p>
          </div>

          <div className="divide-y divide-gray-100">
            {reminders.map((item, index) => {
              const application = item.application;

              if (!application) return null;

              return (
                <div
                  key={`${application._id}-${item.type}-${index}`}
                  className="flex flex-col justify-between gap-4 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-center"
                >
                  {/* Application Details */}
                  <div className="flex items-start gap-3">
                    <div
                      className={`rounded-lg p-3 ${
                        item.type === "interview"
                          ? "bg-purple-50"
                          : item.type === "stale"
                          ? "bg-amber-50"
                          : "bg-indigo-50"
                      }`}
                    >
                      {item.type === "interview" ? (
                        <CalendarDays
                          className="text-purple-600"
                          size={20}
                        />
                      ) : (
                        <Building2
                          className={
                            item.type === "stale"
                              ? "text-amber-600"
                              : "text-indigo-600"
                          }
                          size={20}
                        />
                      )}
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {application.company}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {application.position}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                        <span>{application.status}</span>
                        <span>•</span>

                        {/* Reminder Type */}
                        <span
                          className={`rounded-full px-2 py-1 font-medium ${
                            item.type === "stale"
                              ? "bg-amber-50 text-amber-700"
                              : item.type === "interview"
                              ? "bg-purple-50 text-purple-700"
                              : "bg-indigo-50 text-indigo-700"
                          }`}
                        >
                          {item.type === "stale"
                            ? "Needs attention"
                            : item.type === "interview"
                            ? "Upcoming Interview"
                            : "Follow-up"}
                        </span>

                        {/* Stale Application Information */}
                        {item.type === "stale" && (
                          <>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Clock size={12} />
                              {item.daysSinceUpdate} days since update
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Priority, Dates and Actions */}
                  <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                    {/* Priority */}
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        priorityStyles[application.priority] ||
                        "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {application.priority || "Medium"} priority
                    </span>

                    {/* Overdue Follow-up */}
                    {item.type === "follow-up" && item.overdue && (
                      <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                        Overdue
                      </span>
                    )}

                    {/* Interview Date */}
                    {item.type === "interview" && (
                      <span className="flex items-center gap-1 text-xs font-semibold text-purple-700">
                        <CalendarDays size={14} />
                        {formatDate(
                          item.interviewDate || application.interviewDate
                        )}
                      </span>
                    )}

                    {/* Follow-up Date */}
                    {item.type === "follow-up" &&
                      application.nextFollowUp && (
                        <span className="flex items-center gap-1 text-xs text-gray-500">
                          <CalendarDays size={14} />
                          {formatDate(application.nextFollowUp)}
                        </span>
                      )}

                    {/* Edit Application */}
                    <button
                      onClick={() => handleEdit(application._id)}
                      className="flex items-center gap-2 rounded-lg border border-indigo-200 px-3 py-2 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-50"
                    >
                      <Pencil size={14} />
                      Edit Application
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Reminders;
