import { useEffect, useState } from "react";
import api from "../api/api";
import CourseCard from "../components/CourseCard";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCourses = async () => {
    try {
      const res = await api.get("/courses");
      setCourses(res.data);
    } catch {
      alert("Failed to fetch courses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="dashboard-container">
      <h2>Courses Dashboard</h2>
      <Link to="/create">
        <button>Create New Course</button>
      </Link>
      <div className="courses-list">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} refresh={fetchCourses} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;