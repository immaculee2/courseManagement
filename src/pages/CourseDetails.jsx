import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/api";
import LoadingSpinner from "../components/LoadingSpinner";
import FlashBanner from "../components/FlashBanner";

const CourseDetails = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    const fetchCourse = async () => {
      setStatus("loading");
      try {
        const res = await api.get(`/courses/${id}`);
        if (!cancelled) {
          setCourse(res.data);
          setStatus("ok");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    };
    fetchCourse();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (status === "loading") {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <LoadingSpinner label="Loading course" />
      </div>
    );
  }

  if (status === "error" || !course) {
    return (
      <div>
        <Link
          to="/dashboard"
          className="text-sm font-medium text-teal-700 hover:text-teal-600"
        >
          ← Back to dashboard
        </Link>
        <div className="mt-6">
          <FlashBanner
            type="error"
            message="We could not load this course. It may have been deleted or you may need to sign in again."
          />
        </div>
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
      <article className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {course.name}
        </h1>
        <div className="mt-8 border-t border-slate-100 pt-8">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Description
          </h2>
          <p className="mt-3 whitespace-pre-wrap text-base leading-relaxed text-slate-700">
            {course.description}
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-3 border-t border-slate-100 pt-8">
          <Link
            to={`/update/${course.id}`}
            className="inline-flex rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-500"
          >
            Edit course
          </Link>
        </div>
      </article>
    </div>
  );
};

export default CourseDetails;
