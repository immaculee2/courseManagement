import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api/api";
import CourseForm from "../components/CourseForm";
import LoadingSpinner from "../components/LoadingSpinner";
import FlashBanner from "../components/FlashBanner";

const UpdateCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [fetchState, setFetchState] = useState("loading");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const fetchCourse = useCallback(async () => {
    setFetchState("loading");
    try {
      const res = await api.get(`/courses/${id}`);
      setCourse(res.data);
      setFetchState("ok");
    } catch {
      setFetchState("error");
    }
  }, [id]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCourse();
  }, [fetchCourse]);

  const handleUpdate = async (data) => {
    setFormError("");
    setSubmitting(true);
    try {
      await api.put(`/courses/${id}`, data);
      navigate("/dashboard", {
        state: {
          flash: {
            type: "success",
            message: "Course updated successfully.",
          },
        },
      });
    } catch {
      setFormError(
        "Could not save changes. Check your connection or try signing in again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (fetchState === "loading") {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <LoadingSpinner label="Loading course" />
      </div>
    );
  }

  if (fetchState === "error" || !course) {
    return (
      <div>
        <Link
          to="/dashboard"
          className="text-sm font-medium text-teal-700 hover:text-teal-600"
        >
          ← Back to dashboard
        </Link>
        <FlashBanner
          type="error"
          message="We could not load this course. It may not exist or you may have lost access."
        />
      </div>
    );
  }

  return (
    <div>
      <Link
        to="/dashboard"
        className="text-sm font-medium text-teal-700 hover:text-teal-600"
      >
        ← Back to dashboard
      </Link>
      <h2 className="mt-6 font-serif text-3xl font-bold tracking-tight text-slate-900">
        Update course
      </h2>
      <p className="mt-1 text-slate-600">
        Editing: <span className="font-medium text-slate-800">{course.name}</span>
      </p>
      <div className="mt-8">
        <CourseForm
          onSubmit={handleUpdate}
          initialData={course}
          submitLabel="Save changes"
          isSubmitting={submitting}
          serverError={formError}
        />
      </div>
    </div>
  );
};

export default UpdateCourse;
