
import { Menu, Plus, Search } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const pageTitles = {
  "/dashboard": {
    title: "Dashboard",
    subtitle: "Here's what's happening with your job search.",
  },
  "/applications": {
    title: "Applications",
    subtitle: "Manage and track all your job applications.",
  },
  "/board": {
    title: "Kanban Board",
    subtitle: "Track your progress across application stages.",
  },
  "/calendar": {
    title: "Calendar",
    subtitle: "Keep track of your upcoming interviews and follow-ups.",
  },
  "/reminders": {
    title: "Reminders",
    subtitle: "Stay on top of applications that need attention.",
  },
  "/analyzer": {
    title: "Job Analyzer",
    subtitle: "Compare your skills with a job description.",
  },
};

export default function Header({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();

  const page = pageTitles[location.pathname] || pageTitles["/dashboard"];

  return (
    <header className="sticky top-0 z-30 flex min-h-20 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white/95 px-5 backdrop-blur sm:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-lg p-2 text-[#64748B] hover:bg-[#F1F5F9] lg:hidden"
        >
          <Menu size={21} />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-xl font-bold text-[#111827]">
            {page.title}
          </h1>
          <p className="mt-0.5 hidden text-sm text-[#64748B] sm:block">
            {page.subtitle}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => navigate("/applications")}
          aria-label="Go to applications"
          className="hidden rounded-xl border border-[#E2E8F0] p-2.5 text-[#64748B] transition-colors hover:bg-[#F8FAFC] sm:inline-flex"
        >
          <Search size={18} />
        </button>

        {location.pathname !== "/applications" && (

            <button
            type="button"
            onClick={() => navigate("/applications")}
            className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA] sm:px-4"
            >
            <Plus size={18} />
            <span className="hidden sm:inline">Add Application</span>
            <span className="sm:hidden">Add</span>
            </button>
        )}
      </div>
    </header>
  );
}
