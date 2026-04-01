import { Link } from "react-router-dom";
import api from "../api/api";

const CourseCard = ({ course, refresh, onDeleteError }) => {
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;
    try {
      await api.delete(`/courses/${course.id}`);
      refresh();
    } catch {
      onDeleteError?.(
        `Could not delete “${course.name}”. It may have already been removed, or the server is unavailable.`
      );
    }
  };

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <h3 className="font-serif text-lg font-semibold text-slate-900 line-clamp-2">
        {course.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-4">
        {course.description}
      </p>
      <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
        <Link
          to={`/course/${course.id}`}
          className="inline-flex rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100"
        >
          View
        </Link>
        <Link
          to={`/update/${course.id}`}
          className="inline-flex rounded-lg border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100"
        >
          Edit
        </Link>
        <button
          type="button"
          onClick={handleDelete}
          className="inline-flex rounded-lg border border-transparent px-3 py-1.5 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50"
        >
          Delete
        </button>
      </div>
    </article>
  );
};

export default CourseCard;
