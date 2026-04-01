import { Link } from "react-router-dom";
import api from "../api/api";

const CourseCard = ({ course, refresh }) => {
  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      await api.delete(`/courses/${course.id}`);
      refresh();
    }
  };

  return (
    <div className="course-card">
      <h3>{course.name}</h3>
      <p>{course.description}</p>
      <Link to={`/course/${course.id}`}>
        <button>View</button>
      </Link>
      <Link to={`/update/${course.id}`}>
        <button>Edit</button>
      </Link>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
};

export default CourseCard;