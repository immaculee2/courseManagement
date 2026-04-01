import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/api";
import CourseForm from "../components/CourseForm";

const CreateCourse = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const handleCreate = async (data) => {
    setFormError("");
    setSubmitting(true);
    try {
      await api.post("/courses", data);
      navigate("/dashboard", {
        replace: false,
        state: {
          flash: {
            type: "success",
            message: "Course created successfully.",
          },
        },
      });
    } catch {
      setFormError(
        "Could not create the course. Check that you are still signed in and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Link
        to="/dashboard"
        className="text-sm font-medium text-teal-700 hover:text-teal-600"
      >
        ← Back to dashboard
      </Link>
      <h2 className="mt-6 font-serif text-3xl font-bold tracking-tight text-slate-900">
        Create new course
      </h2>
      <p className="mt-1 text-slate-600">
        Add a name and description. You can edit these later.
      </p>
      <div className="mt-8">
        <CourseForm
          onSubmit={handleCreate}
          submitLabel="Create course"
          isSubmitting={submitting}
          serverError={formError}
        />
      </div>
    </div>
  );
};

export default CreateCourse;
