
import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  CalendarCheck,
  Trophy,
  XCircle,
  ArrowUpRight,
  Clock3,
  RefreshCw,
  Activity,
  CheckCircle2,
  Pencil,
  Trash2,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  getDashboardStats,
  getRecentActivities,
} from "../../services/dashboardService";

const statCards = [
  {
    key: "totalApplications",
    label: "Total Applications",
    icon: BriefcaseBusiness,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    key: "interviews",
    label: "Interviews",
    icon: CalendarCheck,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    key: "offers",
    label: "Offers",
    icon: Trophy,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    key: "rejections",
    label: "Rejections",
    icon: XCircle,
    color: "text-red-600",
    bg: "bg-red-50",
  },
];

function StatCard({ label, value, icon: Icon, color, bg }) {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-[#64748B]">{label}</p>
        <div className={`rounded-xl p-2.5 ${bg}`}>
          <Icon size={20} className={color} />
        </div>
      </div>
      <p className="mt-5 text-3xl font-bold tracking-tight text-[#111827]">
        {value ?? 0}
      </p>
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activities, setActivities] = useState([]);

  const loadDashboard = async () => {
    try {
      setError("");
      const data = await getDashboardStats();

try {
    const activityData = await getRecentActivities();

    setActivities(
        Array.isArray(activityData)
        ? activityData
        : activityData.activities || []
    );
    } catch (activityError) {
    console.error("Failed to load activities:", activityError);
    setActivities([]);
    }
      setStats({
        ...data.stats,
        weeklyActivity: data.weeklyActivity || [],
        recentApplications: data.recentApplications || [],
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load dashboard statistics."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-80 items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-[#64748B]">
          <RefreshCw className="animate-spin" size={18} />
          Loading your dashboard...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
        <p className="font-semibold text-red-700">{error}</p>
        <button
          onClick={loadDashboard}
          className="mt-3 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-red-700 shadow-sm"
        >
          Try again
        </button>
      </div>
    );
  }

  const cards = statCards.map((card) => ({
    ...card,
    value: stats?.[card.key] ?? 0,
  }));

  const weeklyData = (stats?.weeklyActivity || []).map((item) => ({
    date: item._id,
    applications: item.applications,
  }));

  const recentApplications = stats?.recentApplications || [];

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#111827]">
            Your job search overview
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Track your progress and keep your search moving.
          </p>
        </div>

        <button
          onClick={loadDashboard}
          className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm font-medium text-[#64748B] hover:bg-[#F8FAFC]"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <StatCard key={card.key} {...card} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm xl:col-span-2">
          <div className="mb-6">
            <h3 className="font-bold text-[#111827]">Application activity</h3>
            <p className="mt-1 text-sm text-[#64748B]">
              Your application activity over the past week.
            </p>
          </div>

          {weeklyData.length > 0 ? (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="applicationGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#E2E8F0" strokeDasharray="4 4" vertical={false} />
                  <XAxis dataKey="date" tick={{ fill: "#64748B", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{ fill: "#64748B", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="applications"
                    stroke="#4F46E5"
                    strokeWidth={2.5}
                    fill="url(#applicationGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex h-72 items-center justify-center text-sm text-[#94A3B8]">
              No application activity available yet.
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <div className="mb-6 flex items-center gap-2">
            <Clock3 size={19} className="text-amber-500" />
            <h3 className="font-bold text-[#111827]">Search insights</h3>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] p-4">
            <p className="text-sm text-[#64748B]">Conversion rate</p>
            <p className="mt-2 text-3xl font-bold text-[#111827]">
              {stats?.conversionRate ?? 0}%
            </p>
            <p className="mt-2 text-xs text-[#94A3B8]">
              Applications resulting in offers
            </p>
          </div>

          <div className="mt-4 rounded-xl border border-[#E2E8F0] p-4">
            <p className="text-sm text-[#64748B]">Keep going</p>
            <p className="mt-2 text-sm font-medium leading-6 text-[#111827]">
              Every application is a step forward. Keep your tracker updated
              to understand your progress.
            </p>
          </div>
        </section>
      </div>

      <section className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">
          <div>
            <h3 className="font-bold text-[#111827]">Recent applications</h3>
            <p className="mt-1 text-sm text-[#64748B]">
              Your latest job application updates.
            </p>
          </div>
          <ArrowUpRight size={19} className="text-[#94A3B8]" />
        </div>

        {recentApplications.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-[#F8FAFC] text-xs uppercase tracking-wide text-[#64748B]">
                <tr>
                  <th className="px-5 py-3 font-semibold">Company</th>
                  <th className="px-5 py-3 font-semibold">Position</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold">Applied</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {recentApplications.map((application) => (
                  <tr key={application._id}>
                    <td className="px-5 py-4 font-semibold text-[#111827]">
                      {application.company}
                    </td>
                    <td className="px-5 py-4 text-[#64748B]">
                      {application.position}
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                        {application.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-[#64748B]">
                      {application.applicationDate
                        ? new Date(application.applicationDate).toLocaleDateString()
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-12 text-center">
            <BriefcaseBusiness className="mx-auto text-[#CBD5E1]" size={30} />
            <p className="mt-3 font-medium text-[#111827]">
              No applications yet
            </p>
            <p className="mt-1 text-sm text-[#64748B]">
              Your applications will appear here once you add them.
            </p>
          </div>
        )}
      </section>

      {/* Recent Activity Timeline */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center gap-2">
          <Activity size={19} className="text-indigo-600" />
          <div>
            <h3 className="font-bold text-[#111827]">Recent Activity</h3>
            <p className="mt-1 text-sm text-[#64748B]">
              A timeline of your job search updates.
            </p>
          </div>
        </div>

        {activities.length > 0 ? (
          <div className="space-y-5">
            {activities.slice(0, 8).map((item) => {
              const activityIcons = {
                APPLICATION_CREATED: CheckCircle2,
                STATUS_CHANGED: RefreshCw,
                APPLICATION_UPDATED: Pencil,
                APPLICATION_DELETED: Trash2,
              };

              const Icon =
                activityIcons[item.type] || Activity;

              return (
                <div key={item._id} className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50">
                    <Icon size={17} className="text-indigo-600" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-[#111827]">
                      {item.description}
                    </p>

                    {item.application && (
                      <p className="mt-1 text-xs text-[#64748B]">
                        {item.application.company} · {item.application.position}
                      </p>
                    )}

                    <p className="mt-1 text-xs text-[#94A3B8]">
                      {new Date(item.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-8 text-center">
            <Activity size={30} className="mx-auto text-[#CBD5E1]" />
            <p className="mt-3 text-sm font-medium text-[#111827]">
              No recent activity
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              Your job search activities will appear here.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
