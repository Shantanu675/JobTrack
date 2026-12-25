
import { useEffect, useState } from "react";
import { Calendar as BigCalendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { enUS } from "date-fns/locale";
import { getApplications } from "../../services/applicationService";
import "react-big-calendar/lib/css/react-big-calendar.css";

const locales = {
  "en-US": enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const Calendar = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentView, setCurrentView] = useState("month");
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const loadInterviews = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getApplications();
        const applications = response.applications || [];

        const interviewEvents = applications
          .filter((application) => application.interviewDate)
          .map((application) => {
            const interviewDate = new Date(application.interviewDate);

            return {
              id: application._id,
              title: `${application.company} - ${application.position}`,
              start: interviewDate,
              end: new Date(
                interviewDate.getTime() + 60 * 60 * 1000
              ),
              allDay: true,
              resource: application,
            };
          });

        setEvents(interviewEvents);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load interviews."
        );
      } finally {
        setLoading(false);
      }
    };

    loadInterviews();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Interview Calendar
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Keep track of your upcoming interviews in one place.
        </p>
      </div>

      {loading ? (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center text-gray-500">
          Loading interviews...
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-600">
          {error}
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-3">
            <div className="rounded-lg border border-gray-200 bg-white px-4 py-3">
              <p className="text-xs text-gray-500">Scheduled interviews</p>
              <p className="mt-1 text-xl font-semibold text-gray-900">
                {events.length}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="h-[680px]">
              <BigCalendar
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                titleAccessor="title"
                views={["month", "week", "day", "agenda"]}
                view={currentView}
                defaultView="month"
                onView={(nextView) => setCurrentView(nextView)}
                date={currentDate}
                onNavigate={(nextDate) => setCurrentDate(nextDate)}
                popup
                eventPropGetter={() => ({
                    style: {
                        backgroundColor: "#4F46E5",
                        borderRadius: "6px",
                        color: "#FFFFFF",
                        border: "none",
                        padding: "3px 6px",
                        fontSize: "12px",
                        fontWeight: "500",
                    },
                })}
                onSelectEvent={(event) => {
                  window.alert(
                    `${event.resource.company}\n${event.resource.position}\nInterview: ${format(event.start, "PPP")}`
                  );
                }}
              />
            </div>
          </div>

          {events.length === 0 && (
            <p className="text-sm text-gray-500">
              No interviews scheduled yet. Add an interview date to an
              application to see it here.
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default Calendar;
