import { useState } from "react";

const CourseForm = ({
  initialData = {},
  onSubmit,
  submitLabel = "Save course",
  isSubmitting = false,
  serverError = "",
}) => {
  const [name, setName] = useState(initialData.name || "");
  const [description, setDescription] = useState(initialData.description || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    onSubmit({ name, description });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl space-y-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
    >
      {serverError ? (
        <p className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-900">
          {serverError}
        </p>
      ) : null}
      <div>
        <label htmlFor="course-name" className="mb-1.5 block text-sm font-medium text-slate-700">
          Course name
        </label>
        <input
          id="course-name"
          type="text"
          placeholder="e.g. Introduction to Data Structures"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          disabled={isSubmitting}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition-[box-shadow,border-color] placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/25 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500"
        />
      </div>
      <div>
        <label
          htmlFor="course-description"
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          Description
        </label>
        <textarea
          id="course-description"
          placeholder="Summary, objectives, or notes for supervisors…"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={5}
          disabled={isSubmitting}
          className="w-full resize-y rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition-[box-shadow,border-color] placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/25 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500"
        />
      </div>
      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-500 disabled:cursor-not-allowed disabled:bg-teal-400/80"
        >
          {isSubmitting ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default CourseForm;
