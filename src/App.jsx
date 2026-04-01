import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateCourse from "./pages/CreateCourse";
import UpdateCourse from "./pages/UpdateCourse";
import CourseDetails from "./pages/CourseDetails";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
        />
        <Route
          path="/create"
          element={<ProtectedRoute><CreateCourse /></ProtectedRoute>}
        />
        <Route
          path="/update/:id"
          element={<ProtectedRoute><UpdateCourse /></ProtectedRoute>}
        />
        <Route
          path="/course/:id"
          element={<ProtectedRoute><CourseDetails /></ProtectedRoute>}
        />
      </Routes>
    </AuthProvider>
  );
}

export default App;