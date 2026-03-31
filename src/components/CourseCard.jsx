import API from "../api/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const CourseCard = ({ course }) => {

  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: () =>
      API.delete(`/courses/${course.id}`),

    onSuccess: () => {
      queryClient.invalidateQueries(["courses"]);
    },
  });

  return (
    <div className="bg-white p-4 shadow rounded">

      <h2 className="text-xl font-bold">
        {course.title}
      </h2>

      <p>{course.description}</p>

      <button
        onClick={() => deleteMutation.mutate()}
        className="bg-red-500 text-white px-3 py-1 mt-3"
      >
        Delete
      </button>
    </div>
  );
};

export default CourseCard;