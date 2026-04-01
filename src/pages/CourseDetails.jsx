import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

const CourseDetails = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await api.get(`/courses/${id}`);
        setCourse(res.data);
      } catch {
        alert("Failed to fetch course");
      }
    };
    fetchCourse();
  }, [id]);

  if (!course) return <p>Loading...</p>;

  return (
    <div>
      <h2>{course.name}</h2>
      <p>{course.description}</p>
    </div>
  );
};

export default CourseDetails;