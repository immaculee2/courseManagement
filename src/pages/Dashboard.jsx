import { useEffect, useState, useCallback } from "react";
import api from "../api/api";
import CourseCard from "../components/CourseCard";
import { Link, useLocation, useNavigate } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import FlashBanner from "../components/FlashBanner";

const Dashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState("");
  const [actionError, setActionError] = useState("");
  const [flash, setFlash] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const incoming = location.state?.flash;
    if (incoming?.message) {
      setFlash(incoming);
      navigate(".", { replace: true, state: {} });
    }
  }, [location.state, navigate]);

  const fetchCourses = useCallback(async () => {
    setListError("");
    setLoading(true);
    try {
      const res = await api.get("/courses");
      setCourses(res.data);
    } catch {
      setListError("We could not load the course list. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const handleDeleteError = useCallback((message) => {
    setActionError(message);
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <LoadingSpinner label="Loading courses" />
      </div>
    );
  }

  return (
    <div>
      {flash?.message ? (
        <FlashBanner
          type={flash.type === "error" ? "error" : "success"}
          message={flash.message}
          onDismiss={() => setFlash(null)}
        />
      ) : null}
      {listError ? (
        <FlashBanner type="error" message={listError} onDismiss={() => setListError("")} />
      ) : null}
      {actionError ? (
        <FlashBanner type="error" message={actionError} onDismiss={() => setActionError("")} />
      ) : null}

      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-slate-900">
            Courses
          </h2>
          <p className="mt-1 text-slate-600">
            {courses.length === 0
              ? "No courses yet — create your first one."
              : `${courses.length} course${courses.length === 1 ? "" : "s"} on file.`}
          </p>
        </div>
        <Link
          to="/create"
          className="inline-flex w-fit items-center justify-center rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-500"
        >
          Create new course
        </Link>
      </div>

      {courses.length === 0 && !listError ? (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white px-8 py-16 text-center">
          <p className="text-slate-600">Your catalog is empty.</p>
          <Link
            to="/create"
            className="mt-4 inline-block text-sm font-semibold text-teal-700 hover:text-teal-600"
          >
            Add a course →
          </Link>
        </div>
      ) : null}

      {courses.length > 0 ? (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <li key={course.id}>
              <CourseCard
                course={course}
                refresh={fetchCourses}
                onDeleteError={handleDeleteError}
              />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
};

export default Dashboard;
