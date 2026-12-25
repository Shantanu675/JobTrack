
import { useEffect, useState } from "react";
import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  useDraggable,
  useDroppable,
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import {
  getApplications,
  updateApplication,
} from "../../services/applicationService";

const columns = [
  { id: "Applied", title: "Applied", color: "bg-slate-400" },
  { id: "Online Assessment", title: "Online Assessment", color: "bg-blue-500" },
  { id: "Interview", title: "Interview", color: "bg-amber-500" },
  { id: "Offer", title: "Offer", color: "bg-emerald-500" },
  { id: "Rejected", title: "Rejected", color: "bg-red-500" },
];

function ApplicationCard({ application, onStatusChange }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: application._id,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.45 : 1,
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm"
    >
      <div className="flex items-start gap-2">
        <button
          type="button"
          {...listeners}
          {...attributes}
          aria-label={`Drag ${application.company}`}
          className="mt-0.5 cursor-grab text-[#94A3B8] active:cursor-grabbing"
        >
          <GripVertical size={18} />
        </button>

        <div className="min-w-0 flex-1">
          <h4 className="font-semibold text-[#111827]">
            {application.company}
          </h4>
          <p className="mt-1 text-sm text-[#64748B]">
            {application.position}
          </p>
          <p className="mt-3 text-xs text-[#94A3B8]">
            {application.location || "Location not specified"}
          </p>
        </div>
      </div>

      <select
        value={application.status}
        onChange={(event) =>
          onStatusChange(application._id, event.target.value)
        }
        className="mt-3 w-full rounded-lg border border-[#E2E8F0] bg-white px-2 py-2 text-xs text-[#475569] outline-none focus:border-indigo-400"
      >
        {columns.map((option) => (
          <option key={option.id} value={option.id}>
            Move to {option.title}
          </option>
        ))}
      </select>
    </article>
  );
}

function KanbanColumn({ column, applications, onStatusChange }) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <section
      ref={setNodeRef}
      className={`min-h-72 rounded-2xl border p-3 transition-colors ${
        isOver
          ? "border-indigo-400 bg-indigo-50"
          : "border-[#E2E8F0] bg-[#F8FAFC]"
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${column.color}`} />
          <h3 className="text-sm font-semibold text-[#111827]">
            {column.title}
          </h3>
        </div>

        <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-[#64748B]">
          {applications.length}
        </span>
      </div>

      <div className="min-h-52 space-y-3">
        {applications.map((application) => (
          <ApplicationCard
            key={application._id}
            application={application}
            onStatusChange={onStatusChange}
          />
        ))}

        {applications.length === 0 && (
          <div className="rounded-xl border border-dashed border-[#CBD5E1] px-3 py-8 text-center text-xs text-[#94A3B8]">
            Drop applications here
          </div>
        )}
      </div>
    </section>
  );
}

export default function KanbanBoard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor)
  );

  const loadApplications = async () => {
    try {
      setError("");
      const data = await getApplications();
      setApplications(data.applications || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load applications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleStatusChange = async (applicationId, newStatus) => {
    const previousApplications = applications;
    const currentApplication = applications.find(
      (application) => application._id === applicationId
    );

    if (!currentApplication || currentApplication.status === newStatus) return;

    setError("");

    setApplications((current) =>
      current.map((application) =>
        application._id === applicationId
          ? { ...application, status: newStatus }
          : application
      )
    );

    try {
      await updateApplication(applicationId, { status: newStatus });
    } catch (err) {
      setApplications(previousApplications);
      setError(
        err.response?.data?.message || "Unable to update application."
      );
    }
  };

  const handleDragEnd = ({ active, over }) => {
    if (!over) return;

    const application = applications.find(
      (item) => item._id === active.id
    );

    if (!application) return;

    const targetColumn = columns.find(
      (column) => column.id === over.id
    );

    if (targetColumn) {
      handleStatusChange(application._id, targetColumn.id);
    }
  };

  if (loading) {
    return <p className="p-6 text-[#64748B]">Loading board...</p>;
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-[#111827]">
          Application pipeline
        </h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Drag applications between columns to update their status.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
          <button
            onClick={() => setError("")}
            className="ml-2 font-semibold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {columns.map((column) => (
            <KanbanColumn
              key={column.id}
              column={column}
              applications={applications.filter(
                (application) => application.status === column.id
              )}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      </DndContext>
    </div>
  );
}
