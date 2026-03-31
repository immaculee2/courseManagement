import { useQuery } from "@tanstack/react-query";
import API from "../api/api";
import CourseCard from "../components/CourseCard";
import CourseForm from "../components/CourseForm";

const fetchCourses = async () => {
  const res = await API.get("/courses");
  return res.data;
};

const Dashboard = () => {

  const { data, isLoading } = useQuery({
    queryKey: ["courses"],
    queryFn: fetchCourses,
  });

  if (isLoading) return <h1>Loading...</h1>;

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Course Dashboard
      </h1>

      <CourseForm />

      <div className="grid md:grid-cols-3 gap-4 mt-6">

        {data.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}

      </div>
    </div>
  );
};

export default Dashboard;