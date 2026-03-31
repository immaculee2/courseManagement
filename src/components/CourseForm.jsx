import { useState } from "react";
import API from "../api/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const CourseForm = () => {

  const queryClient = useQueryClient();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const mutation = useMutation({
    mutationFn: (newCourse) =>
      API.post("/courses", newCourse),

    onSuccess: () => {
      queryClient.invalidateQueries(["courses"]);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    mutation.mutate({
      title,
      description,
    });

    setTitle("");
    setDescription("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 shadow rounded"
    >
      <h2 className="text-xl mb-3">Add Course</h2>

      <input
        placeholder="Title"
        className="border p-2 w-full mb-2"
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        className="border p-2 w-full mb-2"
        onChange={(e) => setDescription(e.target.value)}
      />

      <button className="bg-green-600 text-white px-4 py-2 rounded">
        Add
      </button>
    </form>
  );
};

export default CourseForm;