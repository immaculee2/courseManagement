import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";
import CourseForm from "../components/CourseForm";

const UpdateCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);

  const fetchCourse = useCallback(async () => {
    try {
      const res = await api.get(`/courses/${id}`);
      setCourse(res.data);
    } catch {
      alert("Failed to fetch course");
    }
  }, [id]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCourse();
  }, [fetchCourse]);

  const handleUpdate = async (data) => {
    try {
      await api.put(`/courses/${id}`, data);
      alert("Course updated successfully!");
      navigate("/dashboard");
    } catch {
      alert("Failed to update course");
    }
  };

  if (!course) return <p>Loading...</p>;

  return (
    <div>
      <h2>Update Course</h2>
      <CourseForm initialData={course} onSubmit={handleUpdate} />
    </div>
  );
};

export default UpdateCourse;