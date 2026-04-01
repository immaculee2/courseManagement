import { useNavigate } from "react-router-dom";
import api from "../api/api";
import CourseForm from "../components/CourseForm";

const CreateCourse = () => {
  const navigate = useNavigate();

  const handleCreate = async (data) => {
    try {
      await api.post("/courses", data);
      alert("Course created successfully!");
      navigate("/dashboard");
    } catch {
      alert("Failed to create course");
    }
  };

  return (
    <div>
      <h2>Create New Course</h2>
      <CourseForm onSubmit={handleCreate} />
    </div>
  );
};

export default CreateCourse;